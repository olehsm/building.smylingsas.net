FROM node:26

# Share Corepack's cache with the non-root dev-container user.
ENV COREPACK_HOME=/home/node/.cache/node/corepack

# Make the Corepack-managed pnpm command available directly.
RUN npm install --global corepack@0.36.0 \
    && corepack enable pnpm \
    && COREPACK_ENABLE_DOWNLOAD_PROMPT=0 corepack prepare pnpm@10.9.0 --activate \
    && chown -R node:node "$COREPACK_HOME"

# Install basic development tools
RUN apt update && apt install -y less man-db sudo

# Ensure default `node` user has access to `sudo`
ARG USERNAME=node
RUN echo $USERNAME ALL=\(root\) NOPASSWD:ALL > /etc/sudoers.d/$USERNAME \
    && chmod 0440 /etc/sudoers.d/$USERNAME

# Set `DEVCONTAINER` environment variable to help with orientation
ENV DEVCONTAINER=true
