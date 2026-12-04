import { getPosts } from "@/utils/utils";
import { Grid } from "@once-ui-system/core";
import { ProjectCard } from "@/components";

interface ProjectsProps {
  range?: [number, number?];
  include?: string[];
  exclude?: string[];
  columns?: "1" | "2" | "3";
  headingAs?: "h2" | "h3";
  compact?: boolean;
  coverAspectRatio?: string;
  customPath?: string[];
  hrefPrefix?: string;
}

export function Projects({
  range,
  include,
  exclude,
  columns = "1",
  headingAs,
  compact,
  coverAspectRatio,
  customPath = ["src", "app", "work", "projects"],
  hrefPrefix,
}: ProjectsProps) {
  const actualHrefPrefix = hrefPrefix ?? customPath[2] ?? "work";
  const allProjects = getPosts(customPath).filter(
    ({ slug }) => (!include || include.includes(slug)) && !exclude?.includes(slug),
  );

  const sortedProjects = allProjects.sort((a, b) => {
    const orderA = a.metadata.order ?? Number.MAX_SAFE_INTEGER;
    const orderB = b.metadata.order ?? Number.MAX_SAFE_INTEGER;

    if (orderA !== orderB) {
      return orderA - orderB;
    }

    return new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime();
  });

  const displayedProjects = range
    ? sortedProjects.slice(range[0] - 1, range[1] ?? sortedProjects.length)
    : sortedProjects;

  return (
    <Grid columns={columns} s={{ columns: 1 }} fillWidth marginBottom="40" gap="16" paddingX="l">
      {displayedProjects.map((post, index) => (
        <ProjectCard
          priority={index < 2}
          key={post.slug}
          href={`/${actualHrefPrefix}/${post.slug}`}
          images={post.metadata.images}
          title={post.metadata.title}
          headingAs={headingAs}
          compact={compact}
          coverAspectRatio={coverAspectRatio}
          description={compact ? "" : post.metadata.summary}
          avatars={post.metadata.team?.map((member) => ({ src: member.avatar })) || []}
          link={post.metadata.link || ""}
        />
      ))}
    </Grid>
  );
}
