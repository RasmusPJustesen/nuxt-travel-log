import type { NominatimResult } from "~~/shared/types"

import z from "zod"

import defineAuthenticatedEventHandler from "../utils/defined-authenticated-event-handler"
import sendZodError from "../utils/send-zod-error"

const searchSchema = z.object({
    q: z.string().min(3, "At least 3 characters is required").trim(),
})

export default defineAuthenticatedEventHandler(
    defineCachedEventHandler(async (event) => {
        const result = await getValidatedQuery(event, searchSchema.safeParse)

        if (!result.success) {
            return sendZodError(event, result.error)
        }

        try {
            const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${result.data.q}`, {
                signal: AbortSignal.timeout(5000),
                headers: {
                    "User-Agent": "justegaard-travel-log | rasmus@justegaard.com",
                },
            })

            if (!response.ok) {
                return sendError(event, createError({
                    statusCode: 504,
                    statusMessage: "Unable to reach search API.",
                }))
            }

            const results = await response.json() as NominatimResult[]
            return results
        }
        catch {
            return sendError(event, createError({
                statusCode: 504,
                statusMessage: "Unable to reach search API.",
            }))
        }
    }, {
        maxAge: 60 * 60 * 24,
        name: "search-nominatim",
        getKey: async (event) => {
            const query = await getQuery(event)
            return query.q?.toString() || ""
        },
    }),
)
