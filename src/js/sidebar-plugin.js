/**
 * The custom sidebar containing all utilities. Each utility is put into its own SidebarPanelSection component.
 *
 * Some sections may require custom, non-persistent settings (e.g. what heading level to change all headings to), which are also declared here
 */

/* WordPress dependencies */
import { __ } from "@wordpress/i18n";
import { PluginSidebar } from "@wordpress/editor";
import { useState } from "@wordpress/element";
import { SelectControl, TabPanel } from "@wordpress/components";

/* Internal dependencies */
import SidebarPanelSection from './components/sidebar-panel-section';
import FixFakeHeadingsButton from './buttons/fix-fake-headings';
import ResetHeadingLevelsButton from './buttons/reset-heading-levels';
import PromoteHeadingLevelsButton from './buttons/promote-heading-levels';
import StripUnderlinesButton from './buttons/strip-underlines';
import NoDoubleSpaceButton from './buttons/double-space-to-single-space';
import RemoveLinebreaksButton from './buttons/remove-linebreaks';
import RemoveNBSPsButton from './buttons/remove-nbsp';
import TitleCaseButton from './buttons/convert-title-case';
import SentenceCaseButton from './buttons/convert-sentence-case';
import RemoveEmptyLinksButton from './buttons/remove-empty-links';
import StripBoldFromHeadingsButton from './buttons/strip-bold-from-headings';
import RemoveTargetBlankButton from './buttons/remove-target-blank';
import ConsolidateFormattingTagsButton from './buttons/consolidate-format-tags';
import DeleteEmptyTextBlocksButton from './buttons/delete-empty-text-blocks';
import {
	fullscreen,
	heading,
	info,
	link,
	pencil,
	tool,
} from '@wordpress/icons';

const CleanupUtilitiesSidebar = () => {
	const [ fakeHeadingsLevel, setFakeHeadingsLevel ] = useState( 2 );
	const [ resetHeadingsLevel, setResetHeadingsLevel ] = useState( 2 );
	const headingLevels = [
		{ label: '2', value: 2 },
		{ label: '3', value: 3 },
		{ label: '4', value: 4 },
	];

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
						if ( tab.name === "headings" ) {
							return <>
								<SidebarPanelSection
									name="mrw-fix-headings"
									title={__("Fix Fake Headings", 'mrw-post-cleanup-utilities')}
									icon={heading}
									description={__("Turns Paragraphs blocks containing only bold text into Heading blocks of the selected level.", 'mrw-post-cleanup-utilities')}
								>
									<SelectControl
										label={__("Heading Level", 'mrw-post-cleanup-utilities')}
										value={fakeHeadingsLevel}
										options={headingLevels}
										onChange={(value) => setFakeHeadingsLevel(parseInt(value))}
										__next40pxDefaultSize
										__nextHasNoMarginBottom
									/>
									<FixFakeHeadingsButton level={fakeHeadingsLevel} />
								</SidebarPanelSection>

								<SidebarPanelSection
									name="mrw-reset-headings"
									title={__("Reset Heading Levels", 'mrw-post-cleanup-utilities')}
									icon={reset}
									description={__("Change all heading blocks to the selected level.", 'mrw-post-cleanup-utilities')}
								>
									<SelectControl
										label={__("Heading Level", 'mrw-post-cleanup-utilities')}
										value={resetHeadingsLevel}
										options={headingLevels}
										onChange={(value) => setResetHeadingsLevel(parseInt(value))}
										__next40pxDefaultSize
										__nextHasNoMarginBottom
									/>
									<ResetHeadingLevelsButton level={resetHeadingsLevel} />
								</SidebarPanelSection>

								<SidebarPanelSection
									name="mrw-no-heading-bold"
									title={__("Strip Bold from Headings", 'mrw-post-cleanup-utilities')}
									icon={textColor}
									description={__("Remove all bold from headings. (May make your headings bolder!)", 'mrw-post-cleanup-utilities')}
								>
									<StripBoldFromHeadings level={resetHeadingsLevel} />
								</SidebarPanelSection>

								<SidebarPanelSection
									name="mrw-promote-headings"
									title={__("Promote Heading Levels", 'mrw-post-cleanup-utilities')}
									icon={levelUp}
									description={__("Move every heading up the hierarchy by one level (e.g. H3 becomes H2). Change is capped at H2.", 'mrw-post-cleanup-utilities')}
									>
									<PromoteHeadingLevelsButton />
								</SidebarPanelSection>
							</>;
						} else {
							return <>
								<SidebarPanelSection
									name="mrw-strip-underlines"
									title={__("Strip Underlines", 'mrw-post-cleanup-utilities')}
									icon={formatUnderline}
									description={__("Remove all underlines created by either the <u> element or inline styles.", 'mrw-post-cleanup-utilities')}
									>
									<StripUnderlinesButton />
								</SidebarPanelSection>

								<SidebarPanelSection
									name="mrw-remove-linebreaks"
									title={__("Remove Linebreaks", 'mrw-post-cleanup-utilities')}
									icon={keyboardReturn}
									description={__("Remove all linebreaks within paragraphs, headings, etc.", 'mrw-post-cleanup-utilities')}
									>
									<RemoveLinebreaksButton />
								</SidebarPanelSection>

								<SidebarPanelSection
									name="mrw-remove-nbsps"
									title={__("Remove Non-breaking Spaces", 'mrw-post-cleanup-utilities')}
									icon={homeButton}
									description={__("Remove the &nbsp; character that can result in double-spaces or undesired text wrapping.", 'mrw-post-cleanup-utilities')}
									>
									<RemoveNBSPsButton />
								</SidebarPanelSection>

								<SidebarPanelSection
									name="mrw-transform-casing"
									title={__("Capitalization", 'mrw-post-cleanup-utilities')}
									icon={formatCapitalize}
									description={__("Convert selected block(s) to \"Sentence case\" or \"Title Case\". If you need ALL CAPS, use CSS or the Letter Case setting.", 'mrw-post-cleanup-utilities')}
									>
									<TitleCaseButton />
									<SentenceCaseButton />
								</SidebarPanelSection>
							</>;
						}
				}
			}
		</TabPanel>

		</PluginSidebar>
	);
};

export default CleanupUtilitiesSidebar;
