import type { DrizzleError } from "drizzle-orm"

import slugify from "slug"

import { findLocationByName, findUniqueSlug, insertLocation } from "../lib/db/queries/location"
import { InsertLocation } from "../lib/db/schema"
import defineAuthenticatedEventHandler from "../utils/defined-authenticated-event-handler"
import sendZodError from "../utils/send-zod-error"

export default defineAuthenticatedEventHandler(async (event) => {
    const result = await readValidatedBody(event, InsertLocation.safeParse)

    if (!result.success) {
        return sendZodError(event, result.error)
    }

    const existingLocation = await findLocationByName(result.data, event.context.user.id)

    if (existingLocation) {
        return sendError(event, createError({
            statusCode: 409,
            statusMessage: "Location with that name already exists.",
        }))
    }

    const slug = await findUniqueSlug(slugify(result.data.name))

    try {
        return insertLocation(result.data, slug, event.context.user.id)
    }
    catch (e) {
        const error = e as DrizzleError
        console.error("INSERT ERROR: ", error.message)
        throw error
    }
})
