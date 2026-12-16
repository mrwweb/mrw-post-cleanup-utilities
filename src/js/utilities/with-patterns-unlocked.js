import { store as blockEditorStore } from "@wordpress/block-editor";

/* The same two block editor settings that the editor's "Enable/Disable editing all patterns" command toggles. */
const SETTINGS = [
	"disableContentOnlyForUnsyncedPatterns",
];

/**
 * Runs a callback with content-only locking turned off for unsynced patterns and template parts, then restores the previous settings.
 *
 * Blocks inside content-only patterns can't be replaced or removed while locked, and those edits fail silently. Core treats a pattern as a locked "section" unless the settings above are on, and updateSettings() is a public block-editor action, so we flip them for the duration of the callback.
 *
 * The callback must be synchronous so the settings are restored before the editor re-renders. Locks from a contentOnly templateLock on a plain block, and synced patterns, are not affected.
 *
 * @param {object}   registry  A data registry, from useRegistry()
 * @param {Function} callback  Synchronous function that makes the block changes
 * @return {*} The callback's return value
 */
export default function withPatternsUnlocked( registry, callback ) {
	const { getSettings } = registry.select( blockEditorStore );
	const { updateSettings } = registry.dispatch( blockEditorStore );

	// These are the same two settings the editor's "Enable/Disable editing all patterns" command toggles.
	const settings = getSettings();
	const previousSettings = {
		disableContentOnlyForUnsyncedPatterns: settings.disableContentOnlyForUnsyncedPatterns ?? false,
	};
	const unlockedSettings = {
		disableContentOnlyForUnsyncedPatterns: true,
	};

	updateSettings( unlockedSettings );
	try {
		return callback();
	} finally {
		updateSettings( previousSettings );
	}
}
