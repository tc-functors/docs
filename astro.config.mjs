// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { collapsibleFrames } from "/src/plugins/collapsible-frames";
import tailwind from "@astrojs/tailwind";
import partytown from "@astrojs/partytown";
import { pluginCollapsibleSections } from "@expressive-code/plugin-collapsible-sections";

// https://astro.build/config
export default defineConfig({
  site: "https://tc-functors.org",
  image: {
    service: {
      entrypoint: "astro/assets/services/sharp",
      config: {
        limitInputPixels: false,
      },
    },
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
  prefetch: {
    prefetchAll: true,
  },
       build: {
         assets: 'assets'
	   },
  integrations: [
    starlight({
      title: 'tc',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/tc-functors/tc' }],
      sidebar: [
	{
	  label: 'Introduction',
	  items: [
            {
              label: "About",
              link: "/",
            },
            {
              label: "Concepts",
              link: "/introduction/concepts",
            },
            {
              label: "Features",
              link: "/introduction/features",
            },
            {
              label: "Resources",
              link: "/introduction/resources"
            }
	]
	},
	{
	  label: 'Getting Started',
	  collapsed: true,
	   items: [
            {
              label: "Installation",
              link: "/getting-started/installation",
            },
            {
              label: "Hello World",
              link: "/getting-started/hello-world",
            },
            {
              label: "Topology Layout",
              link: "/getting-started/topology-layout",
            }
	]

	},

	{
	  label: 'Examples',
	  collapsed: true,
	   items: [
            {
              label: "Rest API",
              link: "/examples/rest-api",
            },
            {
              label: "Evented",
              link: "/examples/evented",
            },
            {
              label: "Chat",
              link: "/examples/chat",
            },
            {
              label: "Progress Tracker (GQL)",
              link: "/examples/progress-tracker",
            }
	]
	},

	{
	  label: 'Entities',
	  collapsed: true,
	  items: [
            {
              label: "Functions",
              link: "/entities/functions",
            },
            {
              label: "Events",
              link: "/entities/events",
            },
            {
              label: "Routes",
              link: "/entities/routes",
            },
            {
              label: "Mutations",
              link: "/entities/mutations",
            },
            {
              label: "Queues",
              link: "/entities/queues",
            },
            {
              label: "Pages",
              link: "/entities/pages",
            },
            {
              label: "Channels",
              link: "/entities/channels",
            },
            {
              label: "States",
              link: "/entities/states",
            },
            {
              label: "Stores",
              link: "/entities/stores",
            }
	  ]
	},
	{
	  label: 'Composition',
	  collapsed: true,
	  items: [
            {
              label: "Basic",
              link: "/composition/basic",
            },
            {
              label: "Transducer",
              link: "/composition/transducer",
            }
	  ]
	},

	{
	  label: 'Interface',
	  collapsed: true,
	  items: [
            {
              label: "CLI",
              link: "/interface/cli",
            },
            {
              label: "Interactive",
              link: "/interface/interactive",
            },
            {
              label: "REPL",
              link: "/interface/repl",
            },
            {
              label: "MCP",
              link: "/interface/mcp",
            },
            {
              label: "Formatter",
              link: "/interface/formatter",
            },
            {
              label: "TUI",
              link: "/interface/tui"
            }
	  ]
	},
	{
	  label: 'Specification',
	  collapsed: true,
	   items: [
            {
              label: "YAML",
              link: "/specification/yaml",
            }
	]
	},

	{
	  label: 'Configuration',
	  collapsed: true,
	  autogenerate: { directory: 'configuration' },
	},
	{
	  label: 'Workflows',
	  collapsed: true,
	   items: [
            {
              label: "Develop",
              link: "/workflows/develop",
            },
            {
              label: "Develop (Remote)",
              link: "/workflows/remote",
            },
            {
              label: "Develop (LLM)",
              link: "/workflows/llm",
            },
            {
              label: "Develop (Clojure)",
              link: "/workflows/clojure",
            },
            {
              label: "Tests",
              link: "/workflows/test",
            },
            {
              label: "Versioning",
              link: "/workflows/versioning",
            },
            {
              label: "Snapshotting",
              link: "/workflows/snapshotting",
            },

            {
              label: "Changes",
              link: "/workflows/changes",
            },
            {
              label: "Canaries",
              link: "/workflows/canaries",
            },
            {
              label: "Audit",
              link: "/workflows/audit",
            }

	   ]
	},

	{
	  label: 'Integrations',
	  collapsed: true,
	  autogenerate: { directory: 'integrations' },
	},

	{
	  label: 'Internals',
	  collapsed: true,
	   items: [
            {
              label: "Overview",
              link: "/internals/overview",
            },
            {
              label: "Compiler",
              link: "/internals/compiler",
            },
            {
              label: "Composer",
              link: "/internals/composer",
            }
	   ]
	},

      ],
    }),

    partytown(),
  ],
});
