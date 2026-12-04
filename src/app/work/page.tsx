import { Column, Heading, Meta, Schema, Text } from "@once-ui-system/core";
import { baseURL, about, person, work } from "@/resources";
import { Projects } from "@/components/work/Projects";

const selectedCaseStudies = ["cycleslide", "pegboard", "ladder-hooks"];

export async function generateMetadata() {
  return Meta.generate({
    title: work.title,
    description: work.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(work.title)}`,
    path: work.path,
  });
}

export default function Work() {
  return (
    <Column maxWidth="m" paddingTop="24">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={work.path}
        title={work.title}
        description={work.description}
        image={`/api/og/generate?title=${encodeURIComponent(work.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Heading as="h1" marginBottom="l" variant="heading-strong-xl" align="center">
        {work.title}
      </Heading>
      <Text variant="body-default-l" align="center" onBackground="neutral-weak" marginBottom="xl">
        Selected products I developed for StoreYour, spanning customer needs, concept development,
        mechanical design, validation, manufacturing, launch, and lifecycle improvement.
      </Text>
      <Column
        as="section"
        aria-labelledby="selected-case-studies"
        fillWidth
        gap="24"
        paddingTop="24"
        marginBottom="40"
        background="surface"
        border="neutral-alpha-weak"
        radius="l"
      >
        <Column paddingX="l">
          <Heading as="h2" id="selected-case-studies" variant="heading-strong-l">
            Selected case studies
          </Heading>
        </Column>
        <Projects
          include={selectedCaseStudies}
          columns="3"
          headingAs="h3"
          coverAspectRatio="1 / 1"
          compact
        />
      </Column>
      <Column as="section" aria-labelledby="more-projects" fillWidth gap="24">
        <Column paddingX="l">
          <Heading as="h2" id="more-projects" variant="heading-strong-l">
            More projects
          </Heading>
        </Column>
        <Projects exclude={selectedCaseStudies} columns="3" headingAs="h3" compact />
      </Column>
    </Column>
  );
}
