import * as vscode from 'vscode';

// This method is called when your extension is activated
export function activate(context: vscode.ExtensionContext) {
	console.log('Your extension "bya6" is now active!');

	// Create a status bar item to show an icon on the left side
	const statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Left, 100);
	statusBarItem.text = '$(extensions)'; // Using VS Code's built-in icon
	statusBarItem.tooltip = 'Bya6 Extension';
	statusBarItem.show();

	// Add the status bar item to subscriptions so it gets disposed when the extension deactivates
	context.subscriptions.push(statusBarItem);

	// Register a command that can be invoked by the user
	let disposable = vscode.commands.registerCommand('bya6.helloWorld', () => {
		vscode.window.showInformationMessage('Hello from Bya6 Extension!');
	});

	context.subscriptions.push(disposable);
}

// This method is called when your extension is deactivated
export function deactivate() {}