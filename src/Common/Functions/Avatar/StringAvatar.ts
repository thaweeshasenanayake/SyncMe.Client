export function stringAvatar(name: string) {
  if (!name) {
    return {
      children: "",
    };
  }
  const nameParts = name.split(" ");
  let children;

  if (nameParts.length === 1) {
    children = `${nameParts[0][0].toUpperCase()}`;
  } else {
    children = `${nameParts[0][0]}${nameParts[1][0].toUpperCase()}`;
  }

  return {
    children: children,
  };
}
