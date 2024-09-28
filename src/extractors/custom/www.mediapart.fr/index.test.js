import assert from 'assert';
import URL from 'url';
import cheerio from 'cheerio';

import Parser from 'mercury';
import getExtractor from 'extractors/get-extractor';
import { excerptContent } from 'utils/text';

const fs = require('fs');

describe('WwwMediapartFrExtractor', () => {
  describe('initial test case', () => {
    let result;
    let url;
    beforeAll(() => {
      url =
        'https://www.mediapart.fr/journal/economie-et-social/180924/liberte-de-la-presse-lvmh-voit-rouge-et-met-mediapart-sur-liste-noire';
      const html =
        fs.readFileSync('./fixtures/www.mediapart.fr/1727538715970.html');
      result =
        Parser.parse(url, { html, fallback: false });
    });

    it('is selected properly', () => {
      // This test should be passing by default.
      // It sanity checks that the correct parser
      // is being selected for URLs from this domain
      const extractor = getExtractor(url);
      assert.equal(extractor.domain, URL.parse(url).hostname)
    })

      it('returns the title', async () => {
    // To pass this test, fill out the title selector
    // in ./src/extractors/custom/www.mediapart.fr/index.js.
    const { title } = await result

    // Update these values with the expected values from
    // the article.
    assert.equal(title, `Liberté de la presse : LVMH voit rouge et met Mediapart sur liste noire`)
  });

it('returns the author', async () => {
    // To pass this test, fill out the author selector
    // in ./src/extractors/custom/www.mediapart.fr/index.js.
    const { author } = await result

    // Update these values with the expected values from
    // the article.
    assert.equal(author, null)
  });

it('returns the date_published', async () => {
    // To pass this test, fill out the date_published selector
    // in ./src/extractors/custom/www.mediapart.fr/index.js.
    const { date_published } = await result

    // Update these values with the expected values from
    // the article.
    assert.equal(date_published, '2024-09-18T12:43:54.000Z')
  });

it('returns the dek', async () => {
    // To pass this test, fill out the dek selector
    // in ./src/extractors/custom/www.mediapart.fr/index.js.
    const { dek } = await result

    // Update these values with the expected values from
    // the article.
    assert.equal(dek, null)
  });

it('returns the lead_image_url', async () => {
    // To pass this test, fill out the lead_image_url selector
    // in ./src/extractors/custom/www.mediapart.fr/index.js.
    const { lead_image_url } = await result

    // Update these values with the expected values from
    // the article.
    assert.equal(lead_image_url, `https://static.mediapart.fr/etmagine/og/journal/files/2023/04/25/20230426-img-bernard-arnault-lvmh-pouvoir-argent-1.jpg`)
  });

    it('returns the content', async () => {
      // To pass this test, fill out the content selector
      // in ./src/extractors/custom/www.mediapart.fr/index.js.
      // You may also want to make use of the clean and transform
      // options.
      const { content } = await result;

      const $ = cheerio.load(content || '');

      const first13 = excerptContent($('*').first().text(), 13)
      const fullText = $('*').first().text()

      // Check if 'read also' is present
      assert.equal( fullText.includes("lire aussi"), false);
      
      // Update these values with the expected values from
      // the article.
      assert.equal(first13, 'Que pense Bernard Arnault de Mediapart, du Canard enchaîné et de La Lettre');
    });
  });
});
