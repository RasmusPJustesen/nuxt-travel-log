export default function useCustomColorMode() {
    const colorMode = useColorMode()

    const isDark = computed({
        get() {
            return colorMode.value === "dark"
        },
        set(_isDark) {
            colorMode.preference = _isDark ? "dark" : "light"
        },
    })

    const colorModeIcon = computed(() => isDark.value ? "lucide:sun" : "lucide:moon")
    const colorModeLabel = computed(() => isDark.value ? "Light Mode" : "Dark Mode")

    return {
        colorMode,
        isDark,
        colorModeIcon,
        colorModeLabel,
    }
}
