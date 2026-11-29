export function initSearch(): void {
    const input = document.getElementById("searchInput") as HTMLInputElement | null;
    const dialog = document.getElementById("searchDialog") as HTMLDialogElement | null;

    if (!input || !dialog) {
        return;
    }
    const searchDialog = dialog;

    function findPagefindInput(): HTMLInputElement | null {
        const container = document.getElementById("search");
        if (!container) return null;
        return container.querySelector<HTMLInputElement>('input[type="search"], input');
    }

    function setPagefindValue(value: string): boolean {
        const pfInput = findPagefindInput();
        if (!pfInput) return false;
        pfInput.value = value;
        pfInput.dispatchEvent(new Event("input", { bubbles: true }));
        return true;
    }

    function openSearch(value: string): void {
        if (!searchDialog.open) searchDialog.showModal();

        let attempts = 0;
        const populate = (): void => {
            if (!searchDialog.open) return;
            attempts += 1;
            const pfInput = findPagefindInput();
            if (pfInput) {
                if (pfInput.value !== value) {
                    pfInput.value = value;
                    pfInput.dispatchEvent(new Event("input", { bubbles: true }));
                }
                pfInput.focus();
            } else if (attempts < 10) {
                window.setTimeout(populate, 50);
            }
        };
        populate();
    }

    input.addEventListener("input", (): void => {
        const value = input.value || "";
        if (value.trim() === "" && !searchDialog.open) return;

        if (!searchDialog.open) {
            openSearch(value);
        } else {
            setPagefindValue(value);
        }
    });

    document.addEventListener("keydown", (event: KeyboardEvent): void => {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
            event.preventDefault();
            openSearch(input.value);
        }
    });
}