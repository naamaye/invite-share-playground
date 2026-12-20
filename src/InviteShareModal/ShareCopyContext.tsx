import React, { useContext } from "react";
import { DEFAULT_SHARE_COPY, ShareCopy } from "./shareCopy";

export const ShareCopyContext = React.createContext<ShareCopy>(DEFAULT_SHARE_COPY);

export function useShareCopy(): ShareCopy {
  return useContext(ShareCopyContext);
}
