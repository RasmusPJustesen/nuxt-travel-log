export default function formatDate(value: number | string) {
    const date = new Date(value)
    return date.toLocaleDateString("da-DK", { day: "numeric", month: "short", year: "numeric" }).replace(".", "").replace(" ", ". ")
}
