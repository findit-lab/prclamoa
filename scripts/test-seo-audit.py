"""Offline regression tests for the read-only SEO audit's Search controls."""
import importlib.util
from pathlib import Path
import unittest

spec = importlib.util.spec_from_file_location('seo_audit', Path(__file__).with_name('check-seo.py'))
audit = importlib.util.module_from_spec(spec)
spec.loader.exec_module(audit)

class SearchControlsTest(unittest.TestCase):
    def check(self, html='', headers=()):
        page = audit.Page()
        page.feed('<html><head>' + html + '</head></html>')
        return audit.search_directive_checks(page, list(headers))

    def test_default_is_unrestricted_not_indexing_proof(self):
        self.assertEqual(self.check(), {'indexable_sitemap_entry': True, 'search_snippet_allowed': True})

    def test_googlebot_meta_can_block_indexing(self):
        self.assertFalse(self.check('<meta name="Googlebot" content="NOINDEX, follow">')['indexable_sitemap_entry'])

    def test_x_robots_tag_can_block_indexing(self):
        self.assertFalse(self.check(headers=['googlebot: noindex'])['indexable_sitemap_entry'])

    def test_nosnippet_meta_blocks_search_snippets(self):
        self.assertFalse(self.check('<meta name="robots" content="nosnippet">')['search_snippet_allowed'])

    def test_max_snippet_zero_header_blocks_search_snippets(self):
        self.assertFalse(self.check(headers=['max-snippet: 0'])['search_snippet_allowed'])

    def test_unlimited_snippets_are_allowed(self):
        self.assertTrue(self.check(headers=['googlebot: max-snippet: -1'])['search_snippet_allowed'])

    def test_other_bot_header_does_not_block_google(self):
        self.assertTrue(self.check(headers=['bingbot: noindex, nosnippet'])['indexable_sitemap_entry'])
        self.assertTrue(self.check(headers=['bingbot: noindex, nosnippet'])['search_snippet_allowed'])

    def test_none_blocks_indexing_and_snippets(self):
        self.assertEqual(self.check(headers=['none']), {'indexable_sitemap_entry': False, 'search_snippet_allowed': False})

    def test_google_restriction_wins_over_generic_allow(self):
        self.assertFalse(self.check('<meta name="robots" content="index, follow"><meta name="googlebot" content="nosnippet">')['search_snippet_allowed'])

if __name__ == '__main__':
    unittest.main()