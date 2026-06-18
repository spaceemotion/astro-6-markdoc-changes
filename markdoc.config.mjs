import { component, Markdoc, defineMarkdocConfig } from '@astrojs/markdoc/config';

export default defineMarkdocConfig({
  tags: {
    ['side-note']: {
      render: component('./src/components/Aside.astro'),
      transform(node, config) {
        return new Markdoc.Tag(config.nodes?.['side-note']?.render, {
          title: node.attributes.title ?? '',
        });
      },
    },
  },
});
