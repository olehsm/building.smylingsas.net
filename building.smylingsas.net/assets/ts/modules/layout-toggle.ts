export function initLayoutToggle(): void {
    const gridButton = document.getElementById("grid-view-btn");
    const listButton = document.getElementById("list-view-btn");
    const listGrid = document.querySelector(".list-grid");

    if (!gridButton || !listButton || !listGrid) return;

    function setView(view: "grid" | "list"): void {
        const isGrid = view === "grid";
        listGrid!.classList.toggle("list-view", !isGrid);
        gridButton!.classList.toggle("active", isGrid);
        listButton!.classList.toggle("active", !isGrid);
        gridButton!.setAttribute("aria-pressed", String(isGrid));
        listButton!.setAttribute("aria-pressed", String(!isGrid));
        localStorage.setItem("listView", view);
    }

    gridButton.addEventListener("click", (): void => setView("grid"));
    listButton.addEventListener("click", (): void => setView("list"));

    const storedView = localStorage.getItem("listView");
    const savedView = storedView === "list" ? "list" : "grid";
    setView(savedView);
}
