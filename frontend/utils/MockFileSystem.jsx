
  // Mock file system data - replace with actual API call
export const mockFileSystem = {
  src: {
    type: "folder",
    children: {
      components: {
        type: "folder",
        children: {
          "Header.js": { type: "file" },
          "Footer.js": { type: "file" },
          "Layout.js": { type: "file" },
          ui: {
            type: "folder",
            children: {
              "Button.js": { type: "file" },
              "Input.js": { type: "file" },
              "Modal.js": { type: "file" },
            },
          },
        },
      },
      pages: {
        type: "folder",
        children: {
          "index.js": { type: "file" },
          "about.js": { type: "file" },
          api: {
            type: "folder",
            children: {
              "users.js": { type: "file" },
              "posts.js": { type: "file" },
            },
          },
        },
      },
      styles: {
        type: "folder",
        children: {
          "globals.css": { type: "file" },
          "Home.module.css": { type: "file" },
        },
      },
      utils: {
        type: "folder",
        children: {
          "helpers.js": { type: "file" },
          "constants.js": { type: "file" },
        },
      },
    },
  },
  public: {
    type: "folder",
    children: {
      images: {
        type: "folder",
        children: {
          "logo.png": { type: "file" },
          "hero.jpg": { type: "file" },
        },
      },
      "favicon.ico": { type: "file" },
    },
  },
  "package.json": { type: "file" },
  "next.config.js": { type: "file" },
  "README.md": { type: "file" },
  ".gitignore": { type: "file" },
};
