export const WwwMediapartFrExtractor = {
  domain: 'www.mediapart.fr',

  title: {
    selectors: [
      // enter title selectors
      ['meta[name="og:title"]', 'value']
    ],
  },

  author: {
    selectors: [
      // enter author selectors
      'p.ui-body-product\\:100.color\\:text-light'
    ],
    transform: {
      'p.ui-body-product\\:100.color\\:text-light': $node => {
        console.log($node)
        return null;
      },
    }
  },

  date_published: {
    selectors: [
      // enter selectors
      ['meta[name="og:article:published_time"]', 'value']
    ],
  },

  dek: {
    selectors: [
      // enter selectors
    ],
  },

  lead_image_url: {
    selectors: [
      // enter selectors
      ['meta[name="og:image"]', 'value']
    ],
  },

  content: {
    selectors: [
      // enter content selectors
      'div.news__body__center__article'
    ],

    // Is there anything in the content you selected that needs transformed
    // before it's consumable content? E.g., unusual lazy loaded images
    transforms: {
      'figure': $node => {
        const $children = $node.children();
        let img;
        let fig;
        for (let i = 0; i < $children.length; i++) {
          const $child = $children.get(i)
          if ($child.attribs && $child.attribs.class && $child.attribs.class.includes('media-container'))  {
            const $mediaContainerChildren = $child.children;
          for (let j = 0; j < $mediaContainerChildren.length; j++) {
              const $c = $mediaContainerChildren[j];
              if ($c.tagName === "img") {
                  img = $c
              }
            }
          }
          if($child.tagName === "figcaption") {
            fig = $child
          }
      }
        // Clear the figure's content
        $node.empty();

        // Re-append the image and legend if they exist
        if (img) {
            $node.append(img);
            if (fig) {
              $node.append(fig);
            }
        }
      },
    },

    // Is there anything that is in the result that shouldn't be?
    // The clean selectors will remove anything that matches from
    // the result
    clean: [
      'span.screen-reader-only',
      'aside.read-also'
    ]
  },
}
