import { findLocation } from "~~/server/lib/db/queries/location"
import { deleteLocationLog } from "~~/server/lib/db/queries/locationLog"
import z from "zod"

import defineAuthenticatedEventHandler from "../../../utils/defined-authenticated-event-handler"

export default defineAuthenticatedEventHandler(async (event) => {
    const slug = getRouterParam(event, "slug") as string
    const location = await findLocation(slug, event.context.user.id)

    if (!location) {
        return sendError(event, createError({
            statusCode: 404,
            statusMessage: "Location not found",
        }))
    }

    const id = getRouterParam(event, "id") as string

    if (!z.coerce.number().safeParse(id).success) {
        return sendError(event, createError({
            statusCode: 422,
            statusMessage: "Invalid location log ID",
        }))
    }

    const deletedLog = await deleteLocationLog(Number(id), event.context.user.id)

    if (!deletedLog) {
        return sendError(event, createError({
            statusCode: 404,
            statusMessage: "Log not found",
        }))
    }

    return setResponseStatus(event, 204)
})
