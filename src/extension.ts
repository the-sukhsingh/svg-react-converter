import * as vscode from 'vscode';
import * as path from 'path';
import { transform } from './transformer';

let isApplyingEdit = false;

const ALLOWED_EXTENSIONS = new Set(['.ts', '.tsx', '.js', '.jsx']);
const ALLOWED_LANGUAGE_IDS = new Set([
	'typescript',
	'typescriptreact',
	'javascript',
	'javascriptreact',
]);

function isSupportedDocument(document: vscode.TextDocument): boolean {
	if (ALLOWED_LANGUAGE_IDS.has(document.languageId)) {
		return true;
	}

	const ext = path.extname(document.fileName || '').toLowerCase();
	return ALLOWED_EXTENSIONS.has(ext);
}

function getInsertedRange(change: vscode.TextDocumentContentChangeEvent): vscode.Range {
	const parts = change.text.split(/\r\n|\r|\n/);
	const lineDelta = parts.length - 1;
	const lastLineLength = parts[parts.length - 1].length;

	if (lineDelta === 0) {
		return new vscode.Range(
			change.range.start,
			change.range.start.translate(0, change.text.length)
		);
	}

	return new vscode.Range(
		change.range.start,
		change.range.start.translate(lineDelta, lastLineLength)
	);
}

export function activate(context: vscode.ExtensionContext) {
	console.log('Congratulations, your extension "svg-react-converter" is now active!');

	const manualConvertCommand = vscode.commands.registerCommand('svg-react-converter.convert', async () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) {
			return;
		}

		if (!isSupportedDocument(editor.document)) {
			vscode.window.showInformationMessage('SVG conversion is enabled only for .ts, .tsx, .js, and .jsx files.');
			return;
		}

		const selection = editor.selection;
		const selectedText = editor.document.getText(selection);

		if (!selectedText || !selectedText.includes('<svg')) {
			vscode.window.showInformationMessage('No SVG text selected to convert.');
			return;
		}

		try {
			const transformed = transform(selectedText);
			if (!transformed.trim()) {
				vscode.window.showWarningMessage('Conversion produced empty output. Original SVG was not changed.');
				return;
			}

			isApplyingEdit = true;
			await editor.edit(editBuilder => {
				editBuilder.replace(selection, transformed);
			});
			isApplyingEdit = false;
		} catch (e) {
			isApplyingEdit = false;
			console.error(e);
			vscode.window.showErrorMessage('Failed to convert SVG.');
		}
	});

	const pasteListener = vscode.workspace.onDidChangeTextDocument(event => {
		if (isApplyingEdit) {
			return;
		}

		if (!isSupportedDocument(event.document)) {
			return;
		}

		if (event.contentChanges.length === 0) {
			return;
		}

		const change = event.contentChanges[0];
		if (change.text.length < 5 || !change.text.includes('<svg')) {
			return;
		}

		try {
			const transformed = transform(change.text);
			if (!transformed.trim() || transformed === change.text) {
				return;
			}

			const editor = vscode.window.activeTextEditor;
			if (editor && editor.document === event.document) {
				const insertedRange = getInsertedRange(change);
				isApplyingEdit = true;
				editor.edit(editBuilder => {
					editBuilder.replace(insertedRange, transformed);
				}).then(
					() => {
						isApplyingEdit = false;
					},
					() => {
						isApplyingEdit = false;
					}
				);
			}
		} catch (e) {
			// It's okay to fail silently on paste
		}
	});

	context.subscriptions.push(manualConvertCommand, pasteListener);
}

export function deactivate() {}
