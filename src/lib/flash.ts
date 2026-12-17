// After a login or a logout the page is loaded again, so a toast shown just before would disappear.
// The message waits here for the short moment between the two pages.

const STORAGE_KEY = "krishihaat-flash-message";

export const saveFlashMessage = (message: string) => {
  try {
    sessionStorage.setItem(STORAGE_KEY, message);
  } catch {
    // Storage is blocked: the user still arrives on the right page, only without the toast
  }
};

// Reads the message and removes it, so it is shown only once
export const takeFlashMessage = () => {
  try {
    const message = sessionStorage.getItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
    return message;
  } catch {
    return null;
  }
};
