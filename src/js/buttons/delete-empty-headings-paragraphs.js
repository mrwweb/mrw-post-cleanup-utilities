/* WordPress Dependencies */
import { __ } from "@wordpress/i18n";
import { useDispatch } from "@wordpress/data";
import { store as blockEditorStore } from "@wordpress/block-editor";
import { closeSmall } from "@wordpress/icons";

/* Internal Dependencies */
import MultiBlockTransformButton from "../components/multi-block-transform-button";

export default function DeleteEmptyParagraphsHeadings() {

    const { removeBlock } = useDispatch(blockEditorStore);

	function isHeadingOrParagraph(block) {
		return block?.name && [ 'core/heading', 'core/paragraph' ].includes( block.name );
	}

	function deleteEmptyBlock(block) {
        console.log(block);
		if ( ! block?.attributes?.content || block.attributes.content.trim() === '' ) {
           removeBlock( block.clientId );
        }
        return false;
	}

	return (
		<MultiBlockTransformButton
			label={__("Delete Emtpy Paragraphs & Headings", 'mrw-post-cleanup-utilities')}
			icon={closeSmall}
			blockTest={isHeadingOrParagraph}
			blockTransform={deleteEmptyBlock}
		/>
	);
}
