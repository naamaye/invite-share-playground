import cx from "classnames";
import { Avatar, type AvatarProps } from "@vibe/core";
import styles from "./AgentAvatar.module.scss";

const AGENT_AVATAR_CONTENT_WRAPPER_CLASS: Partial<Record<string, string>> = {
  large: styles.agentAvatarLarge,
  medium: styles.agentAvatarMedium,
  small: styles.agentAvatarSmall,
  xs: styles.agentAvatarXs,
};

type AgentAvatarProps = Omit<AvatarProps, "square" | "type">;

const AgentAvatar = ({ size, avatarContentWrapperClassName, ...props }: AgentAvatarProps) => {
  return (
    <Avatar
      {...props}
      size={size}
      type="img"
      square
      avatarContentWrapperClassName={cx(
        size ? AGENT_AVATAR_CONTENT_WRAPPER_CLASS[size] : undefined,
        avatarContentWrapperClassName
      )}
    />
  );
};

export default AgentAvatar;
