"use client";

import {
  AvatarGroup,
  Carousel,
  Column,
  Flex,
  Heading,
  Media,
  SmartLink,
  Text,
} from "@once-ui-system/core";

interface ProjectCardProps {
  href: string;
  priority?: boolean;
  images: string[];
  title: string;
  headingAs?: "h2" | "h3";
  compact?: boolean;
  coverAspectRatio?: string;
  description: string;
  avatars: { src: string }[];
  link: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  href,
  priority,
  images = [],
  title,
  headingAs = "h2",
  compact = false,
  coverAspectRatio,
  description,
  avatars,
  link,
}) => {
  if (compact) {
    const cover = images[0];

    return (
      <SmartLink href={href} fillWidth unstyled style={{ display: "block" }}>
        <Column fillWidth gap="12" paddingBottom="16">
          {cover && (
            <Media
              src={cover}
              aspectRatio={coverAspectRatio}
              alt=""
              sizes="(max-width: 768px) 100vw, 320px"
              priority={priority}
              radius="l"
              border="neutral-alpha-weak"
            />
          )}
          <Heading as={headingAs} wrap="balance" variant="heading-strong-xl" marginX="s">
            {title}
          </Heading>
        </Column>
      </SmartLink>
    );
  }

  return (
    <Column fillWidth gap="m">
      <Carousel
        sizes="(max-width: 960px) 100vw, 960px"
        items={images.map((image) => ({
          slide: image,
          alt: title,
        }))}
      />
      <Flex
        s={{ direction: "column" }}
        fillWidth
        paddingX="s"
        paddingTop="12"
        paddingBottom="24"
        gap="l"
      >
        {title && (
          <Flex flex={5}>
            <SmartLink href={href} suffixIcon="chevronRight" style={{ width: "100%" }}>
              <Heading as={headingAs} wrap="balance" variant="heading-strong-xl">
                {title}
              </Heading>
            </SmartLink>
          </Flex>
        )}
        {(avatars?.length > 0 || description?.trim() || link) && (
          <Column flex={7} gap="16">
            {avatars?.length > 0 && <AvatarGroup avatars={avatars} size="m" reverse />}
            {description?.trim() && (
              <Text wrap="balance" variant="body-default-s" onBackground="neutral-weak">
                {description}
              </Text>
            )}
            {link && (
              <Flex gap="24" wrap>
                <SmartLink
                  suffixIcon="arrowUpRightFromSquare"
                  style={{ margin: "0", width: "fit-content" }}
                  href={link}
                >
                  <Text variant="body-default-s">View project</Text>
                </SmartLink>
              </Flex>
            )}
          </Column>
        )}
      </Flex>
    </Column>
  );
};
