"use client";

import { useState } from "react";

type UserAvatarProps = {
  name: string;
  image?: string | null;
  // Size of the circle, for example "h-9 w-9"
  className?: string;
};

// The profile photo of a user, or the first letter of the name when there is no photo
// (or when the photo link does not work). The name is always written next to it, so the
// avatar itself is hidden from screen readers.
const UserAvatar = ({ name, image, className = "h-9 w-9" }: UserAvatarProps) => {
  // Remembers the link that failed, so a new link from the profile page gets its own try
  const [brokenImage, setBrokenImage] = useState("");

  if (image && image !== brokenImage) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={image}
        alt=""
        aria-hidden="true"
        onError={() => setBrokenImage(image)}
        className={`shrink-0 rounded-full object-cover ${className}`}
      />
    );
  }

  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full bg-primary font-semibold text-primary-content ${className}`}
      aria-hidden="true"
    >
      {name.charAt(0).toUpperCase()}
    </span>
  );
};

export default UserAvatar;
