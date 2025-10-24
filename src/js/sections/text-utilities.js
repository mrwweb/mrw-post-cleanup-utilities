import { __ } from "@wordpress/i18n";
import { formatUnderline, keyboardReturn, homeButton, formatCapitalize } from "@wordpress/icons";
import { Fragment } from "@wordpress/element";

import SidebarPanelSection from "../components/sidebar-panel-section";
import StripUnderlinesButton from "../buttons/strip-underlines";
import RemoveLinebreaksButton from "../buttons/remove-linebreaks";
import RemoveNBSPsButton from "../buttons/remove-nbsp";
import TitleCaseButton from "../buttons/convert-title-case";
import SentenceCaseButton from "../buttons/convert-sentence-case";

/**
* The buttons that clean up text
* 
* @returns 
*/
export default function TextUtilities() { 
   return (
		<Fragment>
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
		</Fragment>
   );
}