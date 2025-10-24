import { __ } from "@wordpress/i18n";
import { heading, reset, textColor, levelUp } from "@wordpress/icons";
import { Fragment, useState } from "@wordpress/element";
import { SelectControl } from "@wordpress/components";

import SidebarPanelSection from "../components/sidebar-panel-section";
import FixFakeHeadingsButton from "../buttons/fix-fake-headings";
import ResetHeadingLevelsButton from "../buttons/reset-heading-levels";
import PromoteHeadingLevelsButton from "../buttons/promote-heading-levels";
import StripBoldFromHeadings from "../buttons/strip-bold-from-headings";

/**
* The buttons to adjust headings
* 
* @returns 
*/
export default function HeadingUtilities() {
	const headingLevels = [
		{ label: "2", value: 2 },
		{ label: "3", value: 3 },
		{ label: "4", value: 4 },
	];
	const [fakeHeadingsLevel, setFakeHeadingsLevel] = useState(2);
	const [resetHeadingsLevel, setResetHeadingsLevel] = useState(2);
	return (
		<Fragment>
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
			name="mrw-promote-headings"
			title={__("Promote Heading Levels", 'mrw-post-cleanup-utilities')}
			icon={levelUp}
			description={__("Move every heading up the hierarchy by one level (e.g. H3 becomes H2). Change is capped at H2.", 'mrw-post-cleanup-utilities')}
			>
				<PromoteHeadingLevelsButton />
			</SidebarPanelSection>
			
			<SidebarPanelSection
			name="mrw-no-heading-bold"
			title={__("Strip Bold from Headings", 'mrw-post-cleanup-utilities')}
			icon={textColor}
			description={__("Remove all bold from headings. (May make your headings bolder!)", 'mrw-post-cleanup-utilities')}
			>
				<StripBoldFromHeadings level={resetHeadingsLevel} />
			</SidebarPanelSection>
		</Fragment>
	);
}