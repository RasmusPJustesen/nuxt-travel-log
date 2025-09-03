import { findLocation } from "../../lib/db/queries/location"
import defineAuthenticatedEventHandler from "../../utils/defined-authenticated-event-handler"

export default defineAuthenticatedEventHandler(async (event) => {
    // await new Promise(resolve => setTimeout(resolve, 2000)) // Simulate loading time
    const slug = getRouterParam(event, "slug") as string
    const location = await findLocation(slug, event.context.user.id)

    if (!location) {
        return sendError(event, createError({
            statusCode: 404,
            statusMessage: "Location not found",
        }))
    }

    return location
})
