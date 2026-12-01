interface BeforeInstallPromptEvent extends Event {
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

export function initInstallPrompt(): void {
    const installButton = document.getElementById(
        "installAppBtn",
    ) as HTMLButtonElement | null;
    if (!installButton) return;

    let installPrompt: BeforeInstallPromptEvent | null = null;

    window.addEventListener("beforeinstallprompt", (event: Event): void => {
        event.preventDefault();
        installPrompt = event as BeforeInstallPromptEvent;
        installButton.hidden = false;
    });

    installButton.addEventListener("click", (): void => {
        if (!installPrompt) return;

        const promptEvent = installPrompt;
        installPrompt = null;
        installButton.hidden = true;

        void promptEvent
            .prompt()
            .then(() => promptEvent.userChoice)
            .catch((error: unknown) => {
                console.error("Unable to show the app install prompt.", error);
            });
    });

    window.addEventListener("appinstalled", (): void => {
        installPrompt = null;
        installButton.hidden = true;
    });
}
