import { component, Markdoc, defineMarkdocConfig } from '@astrojs/markdoc/config';

export default defineMarkdocConfig({
  tags: {
    ['side-note']: {
      render: component('./src/components/Aside.astro'),
      transform(node) {
        return new Markdoc.Tag(this.render, {
          title: node.attributes.title ?? '',
        });
      },
    },
  },
});
