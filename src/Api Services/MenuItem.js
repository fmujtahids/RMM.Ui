export const Image_Url = "https://localhost:7281";
export const Api_URL = "https://localhost:7281/api/Menu";

// To Fetch the Menu Items from API
export async function getMenuItems() {
  const response = await fetch(Api_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch from Api");
  }

  return await response.json();
}

export async function getMenuItembyID(id) {
  const response = await fetch(`${Api_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch from Api");
  }

  return await response.json();
}

export async function CreateMenuItem(menuItem) {
  const formData = new FormData();

  formData.append("Name", menuItem.name);
  formData.append("Category", menuItem.category);
  formData.append("Description", menuItem.description);
  formData.append("Price", menuItem.price);

  if (menuItem.image) {
    formData.append("image", menuItem.image);
  }

  const response = await fetch(Api_URL, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const errorText = await response.text();

    throw new Error(errorText || "Failed to Create Menu item");
  }

  return await response.json();
}

export async function UpdateMenuItem(id, menuItem) {
  const formData = new FormData();

  formData.append("Name", menuItem.name);
  formData.append("Category", menuItem.category);
  formData.append("Description", menuItem.description);
  formData.append("Price", menuItem.price);

  if (menuItem.image instanceof File) {
    formData.append("Image", menuItem.image);
  }

  const response = await fetch(`${Api_URL}/${id}`, {
    method: "PUT",
    body: formData,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || "Failed to Update Menu Item");
  }

  return await response.json();
}

export async function DeleteMenuItem(id) {
  const response = await fetch(`${Api_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to Delete Menu item " + id);
  }
}
