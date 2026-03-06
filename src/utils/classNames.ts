export const cn = (
    ...classes: (string | boolean | undefined | null | Record<string, boolean>)[]
) => {
    return classes
        .map((cls) => {
            if (typeof cls === "object" && cls !== null) {
                return Object.entries(cls)
                    .filter(([, condition]) => condition)
                    .map(([className]) => className)
                    .join(" ");
            }
            return cls;
        })
        .filter(Boolean)
        .join(" ");
};
