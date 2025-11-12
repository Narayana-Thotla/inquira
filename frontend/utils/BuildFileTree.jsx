export function BuildFileTree(paths) {
  const root = [];

  for (const pathStr of paths) {
    const parts = pathStr.split("/");
    let currentLevel = root;

    parts.forEach((part, index) => {
      const isLast = index === parts.length - 1;

      // Use regex to check for file extension at last segment
      const isFile = isLast && /\.[a-zA-Z0-9]+$/.test(part);
      const currentPath = parts.slice(0, index + 1).join("/");

      let existing = currentLevel.find((item) => item.name === part);

      if (!existing) {
        existing = {
          name: part,
          path: currentPath,
          type: isFile ? "file" : "folder",
          ...(isFile ? {} : { children: [] }),
        };
        currentLevel.push(existing);
      }

      if (!isFile && existing.children) {
        currentLevel = existing.children;
      }
    });
  }

  return root;
}
