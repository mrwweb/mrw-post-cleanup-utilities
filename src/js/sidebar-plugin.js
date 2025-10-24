/**
 * The custom sidebar containing all utilities. Each utility is put into its own SidebarPanelSection component.
 *
 * Some sections may require custom, non-persistent settings (e.g. what heading level to change all headings to), which are also declared here
 */

/* WordPress dependencies */
import { __ } from "@wordpress/i18n";
import { PluginSidebar } from "@wordpress/editor";
import { TabPanel } from "@wordpress/components";
import { formatCapitalize, heading, tool } from "@wordpress/icons";

/* Internal dependencies */
import HeadingUtilities from "./sidebar-tabs/heading-utilities";
import TextUtilities from "./sidebar-tabs/text-utilities";

const CleanupUtilitiesSidebar = () => {
	return (
		<PluginSidebar
			name="mrw-post-cleanup-utilities"
			title={ __(
				'Post Cleanup Utilities',
				'mrw-post-cleanup-utilities'
			) }
			icon={ tool }
		>
			<TabPanel
				className="mrw-cleanup-utilities-tabs"
				tabs={[
					{
						name: "headings",
						title: __("Headings", 'mrw-post-cleanup-utilities'),
						icon: heading,
					},
					{
						name: "text-cleanup",
						title: __("Text Cleanup", 'mrw-post-cleanup-utilities'),
						icon: formatCapitalize,
					},
			]}>
				{
					(tab) => {
						if ( tab.name === 'headings' ) {
							return <HeadingUtilities />;
						}
						if ( tab.name === 'text-cleanup' ) {
							return <TextUtilities />;
						}
					}
				}
			</TabPanel>
		</PluginSidebar>
	);
};

export default CleanupUtilitiesSidebar;
