export default defineAppConfig({
    ui: {
        input: {
            slots: {
                root: "relative inline-flex items-center",
                base: [
                    "w-full rounded-md border-0 appearance-none placeholder:text-dimmed focus:outline-none disabled:cursor-not-allowed disabled:opacity-75",
                    "transition-colors",
                ],
                leading: "absolute inset-y-0 start-0 flex items-center",
                leadingIcon: "shrink-0 text-dimmed",
                leadingAvatar: "shrink-0",
                leadingAvatarSize: "",
                trailing: "absolute inset-y-0 end-0 flex items-center",
                trailingIcon: "shrink-0 text-dimmed",
            },
            variants: {
                buttonGroup: {
                    horizontal: {
                        root: "group has-focus-visible:z-[1]",
                        base: "group-not-only:group-first:rounded-e-none group-not-only:group-last:rounded-s-none group-not-last:group-not-first:rounded-none",
                    },
                    vertical: {
                        root: "group has-focus-visible:z-[1]",
                        base: "group-not-only:group-first:rounded-b-none group-not-only:group-last:rounded-t-none group-not-last:group-not-first:rounded-none",
                    },
                },
                size: {
                    xs: {
                        base: "px-2 py-1 text-xs gap-1",
                        leading: "ps-2",
                        trailing: "pe-2",
                        leadingIcon: "size-4",
                        leadingAvatarSize: "3xs",
                        trailingIcon: "size-4",
                    },
                    sm: {
                        base: "px-2.5 py-1.5 text-xs gap-1.5",
                        leading: "ps-2.5",
                        trailing: "pe-2.5",
                        leadingIcon: "size-4",
                        leadingAvatarSize: "3xs",
                        trailingIcon: "size-4",
                    },
                    md: {
                        base: "px-2.5 py-1.5 text-sm gap-1.5",
                        leading: "ps-2.5",
                        trailing: "pe-2.5",
                        leadingIcon: "size-5",
                        leadingAvatarSize: "2xs",
                        trailingIcon: "size-5",
                    },
                    lg: {
                        base: "px-3 py-2 text-sm gap-2",
                        leading: "ps-3",
                        trailing: "pe-3",
                        leadingIcon: "size-5",
                        leadingAvatarSize: "2xs",
                        trailingIcon: "size-5",
                    },
                    xl: {
                        base: "px-3 py-2 text-base gap-2",
                        leading: "ps-3",
                        trailing: "pe-3",
                        leadingIcon: "size-6",
                        leadingAvatarSize: "xs",
                        trailingIcon: "size-6",
                    },
                },
                variant: {
                    outline: "text-highlighted bg-default ring ring-inset ring-accented",
                    soft: "text-highlighted bg-elevated/50 hover:bg-elevated focus:bg-elevated disabled:bg-elevated/50",
                    subtle: "text-highlighted bg-highlighted ring ring-inset ring-accented",
                    ghost: "text-highlighted bg-transparent hover:bg-elevated focus:bg-elevated disabled:bg-transparent dark:disabled:bg-transparent",
                    none: "text-highlighted bg-transparent",
                },
                color: {
                    primary: "",
                    secondary: "",
                    success: "",
                    info: "",
                    warning: "",
                    error: "",
                    neutral: "",
                },
                leading: {
                    true: "",
                },
                trailing: {
                    true: "",
                },
                loading: {
                    true: "",
                },
                highlight: {
                    true: "",
                },
                type: {
                    file: "file:me-1.5 file:font-medium file:text-muted file:outline-none",
                },
            },
            compoundVariants: [
                {
                    color: "primary",
                    variant: [
                        "outline",
                        "subtle",
                    ],
                    class: "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary",
                },
                {
                    color: "primary",
                    highlight: true,
                    class: "ring ring-inset ring-primary",
                },
                {
                    color: "neutral",
                    variant: [
                        "outline",
                        "subtle",
                    ],
                    class: "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-inverted",
                },
                {
                    color: "neutral",
                    highlight: true,
                    class: "ring ring-inset ring-inverted",
                },
                {
                    leading: true,
                    size: "xs",
                    class: "ps-7",
                },
                {
                    leading: true,
                    size: "sm",
                    class: "ps-8",
                },
                {
                    leading: true,
                    size: "md",
                    class: "ps-9",
                },
                {
                    leading: true,
                    size: "lg",
                    class: "ps-10",
                },
                {
                    leading: true,
                    size: "xl",
                    class: "ps-11",
                },
                {
                    trailing: true,
                    size: "xs",
                    class: "pe-7",
                },
                {
                    trailing: true,
                    size: "sm",
                    class: "pe-8",
                },
                {
                    trailing: true,
                    size: "md",
                    class: "pe-9",
                },
                {
                    trailing: true,
                    size: "lg",
                    class: "pe-10",
                },
                {
                    trailing: true,
                    size: "xl",
                    class: "pe-11",
                },
                {
                    loading: true,
                    leading: true,
                    class: {
                        leadingIcon: "animate-spin",
                    },
                },
                {
                    loading: true,
                    leading: false,
                    trailing: true,
                    class: {
                        trailingIcon: "animate-spin",
                    },
                },
            ],
            defaultVariants: {
                size: "md",
                color: "primary",
                variant: "subtle",
            },
        },
        textarea: {
            slots: {
                root: "relative inline-flex items-center",
                base: [
                    "w-full rounded-md border-0 appearance-none placeholder:text-dimmed focus:outline-none disabled:cursor-not-allowed disabled:opacity-75",
                    "transition-colors",
                ],
                leading: "absolute start-0 flex items-start",
                leadingIcon: "shrink-0 text-dimmed",
                leadingAvatar: "shrink-0",
                leadingAvatarSize: "",
                trailing: "absolute end-0 flex items-start",
                trailingIcon: "shrink-0 text-dimmed",
            },
            variants: {
                buttonGroup: {
                    horizontal: {
                        root: "group has-focus-visible:z-[1]",
                        base: "group-not-only:group-first:rounded-e-none group-not-only:group-last:rounded-s-none group-not-last:group-not-first:rounded-none",
                    },
                    vertical: {
                        root: "group has-focus-visible:z-[1]",
                        base: "group-not-only:group-first:rounded-b-none group-not-only:group-last:rounded-t-none group-not-last:group-not-first:rounded-none",
                    },
                },
                size: {
                    xs: {
                        base: "px-2 py-1 text-xs gap-1",
                        leading: "ps-2 inset-y-1",
                        trailing: "pe-2 inset-y-1",
                        leadingIcon: "size-4",
                        leadingAvatarSize: "3xs",
                        trailingIcon: "size-4",
                    },
                    sm: {
                        base: "px-2.5 py-1.5 text-xs gap-1.5",
                        leading: "ps-2.5 inset-y-1.5",
                        trailing: "pe-2.5 inset-y-1.5",
                        leadingIcon: "size-4",
                        leadingAvatarSize: "3xs",
                        trailingIcon: "size-4",
                    },
                    md: {
                        base: "px-2.5 py-1.5 text-sm gap-1.5",
                        leading: "ps-2.5 inset-y-1.5",
                        trailing: "pe-2.5 inset-y-1.5",
                        leadingIcon: "size-5",
                        leadingAvatarSize: "2xs",
                        trailingIcon: "size-5",
                    },
                    lg: {
                        base: "px-3 py-2 text-sm gap-2",
                        leading: "ps-3 inset-y-2",
                        trailing: "pe-3 inset-y-2",
                        leadingIcon: "size-5",
                        leadingAvatarSize: "2xs",
                        trailingIcon: "size-5",
                    },
                    xl: {
                        base: "px-3 py-2 text-base gap-2",
                        leading: "ps-3 inset-y-2",
                        trailing: "pe-3 inset-y-2",
                        leadingIcon: "size-6",
                        leadingAvatarSize: "xs",
                        trailingIcon: "size-6",
                    },
                },
                variant: {
                    outline: "text-highlighted bg-default ring ring-inset ring-accented",
                    soft: "text-highlighted bg-elevated/50 hover:bg-elevated focus:bg-elevated disabled:bg-elevated/50",
                    subtle: "text-highlighted bg-highlighted ring ring-inset ring-accented",
                    ghost: "text-highlighted bg-transparent hover:bg-elevated focus:bg-elevated disabled:bg-transparent dark:disabled:bg-transparent",
                    none: "text-highlighted bg-transparent",
                },
                color: {
                    primary: "",
                    secondary: "",
                    success: "",
                    info: "",
                    warning: "",
                    error: "",
                    neutral: "",
                },
                leading: {
                    true: "",
                },
                trailing: {
                    true: "",
                },
                loading: {
                    true: "",
                },
                highlight: {
                    true: "",
                },
                type: {
                    file: "file:me-1.5 file:font-medium file:text-muted file:outline-none",
                },
                autoresize: {
                    true: {
                        base: "resize-none",
                    },
                },
            },
            compoundVariants: [
                {
                    color: "primary",
                    variant: [
                        "outline",
                        "subtle",
                    ],
                    class: "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary",
                },
                {
                    color: "primary",
                    highlight: true,
                    class: "ring ring-inset ring-primary",
                },
                {
                    color: "neutral",
                    variant: [
                        "outline",
                        "subtle",
                    ],
                    class: "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-inverted",
                },
                {
                    color: "neutral",
                    highlight: true,
                    class: "ring ring-inset ring-inverted",
                },
                {
                    leading: true,
                    size: "xs",
                    class: "ps-7",
                },
                {
                    leading: true,
                    size: "sm",
                    class: "ps-8",
                },
                {
                    leading: true,
                    size: "md",
                    class: "ps-9",
                },
                {
                    leading: true,
                    size: "lg",
                    class: "ps-10",
                },
                {
                    leading: true,
                    size: "xl",
                    class: "ps-11",
                },
                {
                    trailing: true,
                    size: "xs",
                    class: "pe-7",
                },
                {
                    trailing: true,
                    size: "sm",
                    class: "pe-8",
                },
                {
                    trailing: true,
                    size: "md",
                    class: "pe-9",
                },
                {
                    trailing: true,
                    size: "lg",
                    class: "pe-10",
                },
                {
                    trailing: true,
                    size: "xl",
                    class: "pe-11",
                },
                {
                    loading: true,
                    leading: true,
                    class: {
                        leadingIcon: "animate-spin",
                    },
                },
                {
                    loading: true,
                    leading: false,
                    trailing: true,
                    class: {
                        trailingIcon: "animate-spin",
                    },
                },
            ],
            defaultVariants: {
                size: "md",
                color: "primary",
                variant: "subtle",
            },
        },
        button: {
            slots: {
                base: [
                    "rounded-md font-medium inline-flex items-center disabled:cursor-not-allowed aria-disabled:cursor-not-allowed disabled:opacity-75 aria-disabled:opacity-75",
                    "transition-colors",
                ],
                label: "truncate",
                leadingIcon: "shrink-0",
                leadingAvatar: "shrink-0",
                leadingAvatarSize: "",
                trailingIcon: "shrink-0",
            },
            variants: {
                buttonGroup: {
                    horizontal: "not-only:first:rounded-e-none not-only:last:rounded-s-none not-last:not-first:rounded-none focus-visible:z-[1]",
                    vertical: "not-only:first:rounded-b-none not-only:last:rounded-t-none not-last:not-first:rounded-none focus-visible:z-[1]",
                },
                color: {
                    primary: "",
                    secondary: "",
                    success: "",
                    info: "",
                    warning: "",
                    error: "",
                    neutral: "",
                },
                variant: {
                    solid: "",
                    outline: "",
                    soft: "",
                    subtle: "",
                    ghost: "",
                    link: "",
                },
                size: {
                    xs: {
                        base: "px-2 py-1 text-xs gap-1",
                        leadingIcon: "size-4",
                        leadingAvatarSize: "3xs",
                        trailingIcon: "size-4",
                    },
                    sm: {
                        base: "px-2.5 py-1.5 text-xs gap-1.5",
                        leadingIcon: "size-4",
                        leadingAvatarSize: "3xs",
                        trailingIcon: "size-4",
                    },
                    md: {
                        base: "px-2.5 py-1.5 text-sm gap-1.5",
                        leadingIcon: "size-5",
                        leadingAvatarSize: "2xs",
                        trailingIcon: "size-5",
                    },
                    lg: {
                        base: "px-3 py-2 text-sm gap-2",
                        leadingIcon: "size-5",
                        leadingAvatarSize: "2xs",
                        trailingIcon: "size-5",
                    },
                    xl: {
                        base: "px-3 py-2 text-base gap-2",
                        leadingIcon: "size-6",
                        leadingAvatarSize: "xs",
                        trailingIcon: "size-6",
                    },
                },
                block: {
                    true: {
                        base: "w-full justify-center",
                        trailingIcon: "ms-auto",
                    },
                },
                square: {
                    true: "",
                },
                leading: {
                    true: "",
                },
                trailing: {
                    true: "",
                },
                loading: {
                    true: "",
                },
                active: {
                    true: {
                        base: "",
                    },
                    false: {
                        base: "",
                    },
                },
            },
            compoundVariants: [
                {
                    color: "primary",
                    variant: "solid",
                    class: "text-inverted bg-primary hover:bg-primary/75 active:bg-primary/75 disabled:bg-primary aria-disabled:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                },
                {
                    color: "primary",
                    variant: "outline",
                    class: "ring ring-inset ring-primary/50 text-primary hover:bg-primary/10 active:bg-primary/10 disabled:bg-transparent aria-disabled:bg-transparent dark:disabled:bg-transparent dark:aria-disabled:bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                },
                {
                    color: "primary",
                    variant: "soft",
                    class: "text-primary bg-primary/10 hover:bg-primary/15 active:bg-primary/15 focus:outline-none focus-visible:bg-primary/15 disabled:bg-primary/10 aria-disabled:bg-primary/10",
                },
                {
                    color: "primary",
                    variant: "subtle",
                    class: "text-primary ring ring-inset ring-primary/25 bg-primary/10 hover:bg-primary/15 active:bg-primary/15 disabled:bg-primary/10 aria-disabled:bg-primary/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                },
                {
                    color: "primary",
                    variant: "ghost",
                    class: "text-primary hover:bg-primary/10 active:bg-primary/10 focus:outline-none focus-visible:bg-primary/10 disabled:bg-transparent aria-disabled:bg-transparent dark:disabled:bg-transparent dark:aria-disabled:bg-transparent",
                },
                {
                    color: "primary",
                    variant: "link",
                    class: "text-primary hover:text-primary/75 active:text-primary/75 disabled:text-primary aria-disabled:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary",
                },
                {
                    color: "neutral",
                    variant: "solid",
                    class: "text-inverted bg-inverted hover:bg-inverted/90 active:bg-inverted/90 disabled:bg-inverted aria-disabled:bg-inverted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-inverted",
                },
                {
                    color: "neutral",
                    variant: "outline",
                    class: "ring ring-inset ring-accented text-default bg-default hover:bg-elevated active:bg-elevated disabled:bg-default aria-disabled:bg-default focus:outline-none focus-visible:ring-2 focus-visible:ring-inverted",
                },
                {
                    color: "neutral",
                    variant: "soft",
                    class: "text-default bg-elevated hover:bg-accented/75 active:bg-accented/75 focus:outline-none focus-visible:bg-accented/75 disabled:bg-elevated aria-disabled:bg-elevated",
                },
                {
                    color: "neutral",
                    variant: "subtle",
                    class: "ring ring-inset ring-accented text-default bg-highlighted hover:bg-accented/75 active:bg-accented/75 disabled:bg-elevated aria-disabled:bg-elevated focus:outline-none focus-visible:ring-2 focus-visible:ring-inverted",
                },
                {
                    color: "neutral",
                    variant: "ghost",
                    class: "text-default hover:bg-elevated active:bg-elevated focus:outline-none focus-visible:bg-elevated hover:disabled:bg-transparent dark:hover:disabled:bg-transparent hover:aria-disabled:bg-transparent dark:hover:aria-disabled:bg-transparent",
                },
                {
                    color: "neutral",
                    variant: "link",
                    class: "text-muted hover:text-default active:text-default disabled:text-muted aria-disabled:text-muted focus:outline-none focus-visible:ring-inset focus-visible:ring-2 focus-visible:ring-inverted",
                },
                {
                    size: "xs",
                    square: true,
                    class: "p-1",
                },
                {
                    size: "sm",
                    square: true,
                    class: "p-1.5",
                },
                {
                    size: "md",
                    square: true,
                    class: "p-1.5",
                },
                {
                    size: "lg",
                    square: true,
                    class: "p-2",
                },
                {
                    size: "xl",
                    square: true,
                    class: "p-2",
                },
                {
                    loading: true,
                    leading: true,
                    class: {
                        leadingIcon: "animate-spin",
                    },
                },
                {
                    loading: true,
                    leading: false,
                    trailing: true,
                    class: {
                        trailingIcon: "animate-spin",
                    },
                },
            ],
            defaultVariants: {
                color: "primary",
                variant: "solid",
                size: "md",
            },
        },
        separator: {
            slots: {
                root: "flex items-center align-center text-center",
                border: "",
                container: "font-medium text-default flex",
                icon: "shrink-0 size-5",
                avatar: "shrink-0",
                avatarSize: "2xs",
                label: "text-sm",
            },
            variants: {
                color: {
                    primary: {
                        border: "border-primary",
                    },
                    secondary: {
                        border: "border-secondary",
                    },
                    success: {
                        border: "border-success",
                    },
                    info: {
                        border: "border-info",
                    },
                    warning: {
                        border: "border-warning",
                    },
                    error: {
                        border: "border-error",
                    },
                    neutral: {
                        border: "border-accented",
                    },
                },
                orientation: {
                    horizontal: {
                        root: "w-full flex-row",
                        border: "w-full",
                        container: "mx-3 whitespace-nowrap",
                    },
                    vertical: {
                        root: "h-full flex-col",
                        border: "h-full",
                        container: "my-2",
                    },
                },
                size: {
                    xs: "",
                    sm: "",
                    md: "",
                    lg: "",
                    xl: "",
                },
                type: {
                    solid: {
                        border: "border-solid",
                    },
                    dashed: {
                        border: "border-dashed",
                    },
                    dotted: {
                        border: "border-dotted",
                    },
                },
            },
            compoundVariants: [
                {
                    orientation: "horizontal",
                    size: "xs",
                    class: {
                        border: "border-t",
                    },
                },
                {
                    orientation: "horizontal",
                    size: "sm",
                    class: {
                        border: "border-t-[2px]",
                    },
                },
                {
                    orientation: "horizontal",
                    size: "md",
                    class: {
                        border: "border-t-[3px]",
                    },
                },
                {
                    orientation: "horizontal",
                    size: "lg",
                    class: {
                        border: "border-t-[4px]",
                    },
                },
                {
                    orientation: "horizontal",
                    size: "xl",
                    class: {
                        border: "border-t-[5px]",
                    },
                },
                {
                    orientation: "vertical",
                    size: "xs",
                    class: {
                        border: "border-s",
                    },
                },
                {
                    orientation: "vertical",
                    size: "sm",
                    class: {
                        border: "border-s-[2px]",
                    },
                },
                {
                    orientation: "vertical",
                    size: "md",
                    class: {
                        border: "border-s-[3px]",
                    },
                },
                {
                    orientation: "vertical",
                    size: "lg",
                    class: {
                        border: "border-s-[4px]",
                    },
                },
                {
                    orientation: "vertical",
                    size: "xl",
                    class: {
                        border: "border-s-[5px]",
                    },
                },
            ],
            defaultVariants: {
                color: "neutral",
                size: "xs",
                type: "solid",
            },
        },
        dropdownMenu: {
            slots: {
                content: "min-w-32 bg-highlighted shadow-lg rounded-md ring ring-default overflow-hidden data-[state=open]:animate-[scale-in_100ms_ease-out] data-[state=closed]:animate-[scale-out_100ms_ease-in] origin-(--reka-dropdown-menu-content-transform-origin) flex flex-col",
                viewport: "relative divide-y divide-default scroll-py-1 overflow-y-auto flex-1",
                arrow: "fill-default",
                group: "p-1 isolate",
                label: "w-full flex items-center font-semibold text-highlighted",
                separator: "-mx-1 my-1 h-px bg-border",
                item: "group relative w-full flex items-center select-none outline-none before:absolute before:z-[-1] before:inset-px before:rounded-md data-disabled:cursor-not-allowed data-disabled:opacity-75",
                itemLeadingIcon: "shrink-0",
                itemLeadingAvatar: "shrink-0",
                itemLeadingAvatarSize: "",
                itemTrailing: "ms-auto inline-flex gap-1.5 items-center",
                itemTrailingIcon: "shrink-0",
                itemTrailingKbds: "hidden lg:inline-flex items-center shrink-0",
                itemTrailingKbdsSize: "",
                itemLabel: "truncate",
                itemLabelExternalIcon: "inline-block size-3 align-top text-dimmed",
            },
            variants: {
                color: {
                    primary: "",
                    secondary: "",
                    success: "",
                    info: "",
                    warning: "",
                    error: "",
                    neutral: "",
                },
                active: {
                    true: {
                        item: "text-highlighted before:bg-elevated",
                        itemLeadingIcon: "text-default",
                    },
                    false: {
                        item: [
                            "text-default data-highlighted:text-highlighted data-[state=open]:text-highlighted data-highlighted:before:bg-elevated/50 data-[state=open]:before:bg-elevated/50",
                            "transition-colors before:transition-colors",
                        ],
                        itemLeadingIcon: [
                            "text-dimmed group-data-highlighted:text-default group-data-[state=open]:text-default",
                            "transition-colors",
                        ],
                    },
                },
                loading: {
                    true: {
                        itemLeadingIcon: "animate-spin",
                    },
                },
                size: {
                    xs: {
                        label: "p-1 text-xs gap-1",
                        item: "p-1 text-xs gap-1",
                        itemLeadingIcon: "size-4",
                        itemLeadingAvatarSize: "3xs",
                        itemTrailingIcon: "size-4",
                        itemTrailingKbds: "gap-0.5",
                        itemTrailingKbdsSize: "sm",
                    },
                    sm: {
                        label: "p-1.5 text-xs gap-1.5",
                        item: "p-1.5 text-xs gap-1.5",
                        itemLeadingIcon: "size-4",
                        itemLeadingAvatarSize: "3xs",
                        itemTrailingIcon: "size-4",
                        itemTrailingKbds: "gap-0.5",
                        itemTrailingKbdsSize: "sm",
                    },
                    md: {
                        label: "p-1.5 text-sm gap-1.5",
                        item: "p-1.5 text-sm gap-1.5",
                        itemLeadingIcon: "size-5",
                        itemLeadingAvatarSize: "2xs",
                        itemTrailingIcon: "size-5",
                        itemTrailingKbds: "gap-0.5",
                        itemTrailingKbdsSize: "md",
                    },
                    lg: {
                        label: "p-2 text-sm gap-2",
                        item: "p-2 text-sm gap-2",
                        itemLeadingIcon: "size-5",
                        itemLeadingAvatarSize: "2xs",
                        itemTrailingIcon: "size-5",
                        itemTrailingKbds: "gap-1",
                        itemTrailingKbdsSize: "md",
                    },
                    xl: {
                        label: "p-2 text-base gap-2",
                        item: "p-2 text-base gap-2",
                        itemLeadingIcon: "size-6",
                        itemLeadingAvatarSize: "xs",
                        itemTrailingIcon: "size-6",
                        itemTrailingKbds: "gap-1",
                        itemTrailingKbdsSize: "lg",
                    },
                },
            },
            compoundVariants: [
                {
                    color: "primary",
                    active: false,
                    class: {
                        item: "text-primary data-highlighted:text-primary data-highlighted:before:bg-primary/10 data-[state=open]:before:bg-primary/10",
                        itemLeadingIcon: "text-primary/75 group-data-highlighted:text-primary group-data-[state=open]:text-primary",
                    },
                },
                {
                    color: "primary",
                    active: true,
                    class: {
                        item: "text-primary before:bg-primary/10",
                        itemLeadingIcon: "text-primary",
                    },
                },
            ],
            defaultVariants: {
                size: "md",
            },
        },
        modal: {
            slots: {
                overlay: "fixed inset-0 bg-elevated/75",
                content: "fixed bg-highlighted divide-y divide-default flex flex-col focus:outline-none",
                header: "flex items-center gap-1.5 p-4 sm:px-6 min-h-16",
                wrapper: "",
                body: "flex-1 overflow-y-auto p-4 sm:p-6",
                footer: "flex items-center gap-1.5 p-4 sm:px-6",
                title: "text-highlighted font-semibold",
                description: "mt-1 text-muted text-sm",
                close: "absolute top-4 end-4",
            },
            variants: {
                transition: {
                    true: {
                        overlay: "data-[state=open]:animate-[fade-in_200ms_ease-out] data-[state=closed]:animate-[fade-out_200ms_ease-in]",
                        content: "data-[state=open]:animate-[scale-in_200ms_ease-out] data-[state=closed]:animate-[scale-out_200ms_ease-in]",
                    },
                },
                fullscreen: {
                    true: {
                        content: "inset-0",
                    },
                    false: {
                        content: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100vw-2rem)] max-w-lg max-h-[calc(100dvh-2rem)] sm:max-h-[calc(100dvh-4rem)] rounded-lg shadow-lg ring ring-default overflow-hidden",
                    },
                },
            },
        },
        slideover: {
            slots: {
                overlay: "fixed inset-0 bg-elevated/75",
                content: "fixed bg-default divide-y divide-default sm:ring ring-default sm:shadow-lg flex flex-col focus:outline-none",
                header: "flex items-center gap-1.5 p-4 sm:px-6 min-h-16",
                wrapper: "",
                body: "flex-1 overflow-y-auto p-4 sm:p-6",
                footer: "flex items-center gap-1.5 p-4 sm:px-6",
                title: "text-3xl text-highlighted font-semibold",
                description: "mt-1 text-muted text-base",
                close: "absolute top-4 end-4",
            },
            variants: {
                side: {
                    top: {
                        content: "inset-x-0 top-0 max-h-full",
                    },
                    right: {
                        content: "right-0 inset-y-0 w-full max-w-md",
                    },
                    bottom: {
                        content: "inset-x-0 bottom-0 max-h-full",
                    },
                    left: {
                        content: "left-0 inset-y-0 w-full max-w-md",
                    },
                },
                transition: {
                    true: {
                        overlay: "data-[state=open]:animate-[fade-in_200ms_ease-out] data-[state=closed]:animate-[fade-out_200ms_ease-in]",
                    },
                },
            },
            compoundVariants: [
                {
                    transition: true,
                    side: "top",
                    class: {
                        content: "data-[state=open]:animate-[slide-in-from-top_200ms_ease-in-out] data-[state=closed]:animate-[slide-out-to-top_200ms_ease-in-out]",
                    },
                },
                {
                    transition: true,
                    side: "right",
                    class: {
                        content: "data-[state=open]:animate-[slide-in-from-right_200ms_ease-in-out] data-[state=closed]:animate-[slide-out-to-right_200ms_ease-in-out]",
                    },
                },
                {
                    transition: true,
                    side: "bottom",
                    class: {
                        content: "data-[state=open]:animate-[slide-in-from-bottom_200ms_ease-in-out] data-[state=closed]:animate-[slide-out-to-bottom_200ms_ease-in-out]",
                    },
                },
                {
                    transition: true,
                    side: "left",
                    class: {
                        content: "data-[state=open]:animate-[slide-in-from-left_200ms_ease-in-out] data-[state=closed]:animate-[slide-out-to-left_200ms_ease-in-out]",
                    },
                },
            ],
        },
    },
})
