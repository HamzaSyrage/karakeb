import { REPO_URL, SITE_URL } from "@/config/const";
import type { Site } from "@/lib/site";

const siteConfig: Site = {
	name: "Karakeb",
	tagline: "Community docs for Linux people",
	description:
		"Guides, references and articles about Linux, the shell and programming, written and maintained by the Karakeb community.",
	url: SITE_URL,
	lang: "en",
	dir: "ltr",
	locale: "en_US",
	keywords: [
		"linux",
		"bash",
		"shell",
		"programming",
		"documentation",
		"open source",
	],
	nav: [
		{
			label: "Docs",
			href: "/docs",
		},
		{
			label: "Articles",
			href: "/articles",
		},
		{
			label: "About",
			href: "/about",
		},
	],
	footer: {
		text: "Written by the community, for everyone.",
		links: [
			{
				label: "GitHub",
				href: REPO_URL,
			},
			{
				label: "RSS",
				href: "/feed.xml",
			},
		],
	},
	repo: {
		url: REPO_URL,
		branch: "main",
	},
	labels: {
		search: "Search",
		searchPlaceholder: "Search docs and articles",
		noResults: "Nothing found. Try different words.",
		menu: "Menu",
		onThisPage: "On this page",
		inThisSection: "In this section",
		editPage: "Edit this page",
		updated: "Updated",
		previous: "Previous",
		next: "Next",
		minRead: "min read",
		notFoundTitle: "This page does not exist",
		notFoundText: "The link may be old, or the page was moved.",
		backHome: "Back to home",
		pages: "Pages",
	},
};

export default siteConfig;
