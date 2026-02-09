# source-tracker

By leveraging the source map mechanism of the build tool, you can trace the JavaScript code in the source panel of the browser developer tools back to your IDE

# Get Started

## Install

![](./assets/install.gif)

## Build Tool Config

### Vite

```JavaScript
import path from 'node:path';
import {URL} from 'url';
import {exec} from 'child_process';

plugins: [
    {
        name: 'source-tracker',
        configureServer(server) {
            server.middlewares.use((req, res, next) => {
                if (
                    req.url?.includes('/__open-in-vscode') ||
                    req.url?.includes('/__open-in-intelliJ-idea')
                ) {
                    let body = '';
                    req.on(
                        'data',
                        (chunk) => (body += chunk.toString()),
                    );
                    req.on('end', () => {
                        const {fileUrl, endLine, endColumn} =
                            JSON.parse(body);
                        const file = new URL(fileUrl);
                        const filePath = file.pathname;
                        const localPath = path.join(
                            process.cwd(),
                            filePath,
                        );
                        let cmd = null;
                        if (
                            req.url?.endsWith(
                                '/__open-in-intelliJ-idea',
                            )
                        ) {
                            cmd = `idea64 --line ${endLine + 1} --column ${endColumn + 1} "${localPath}"`;
                        }
                        if (req.url?.endsWith('/__open-in-vscode')) {
                            cmd = `code -g "${localPath}:${endLine + 1}:${endColumn + 1}"`;
                        }
                        if (cmd) {
                            exec(cmd, (err, stdout, stderr) => {
                                if (err)
                                    console.error('exec error:', err);
                                if (stdout)
                                    console.log('stdout:', stdout);
                                if (stderr)
                                    console.log('stderr:', stderr);
                            });
                        }
                        res.statusCode = 200;
                        res.setHeader(
                            'Content-Type',
                            'text/plain; charset=utf-8',
                        );
                        res.end('ok');
                    });
                    return;
                }
                next();
            });
        },
    },
]
```

In fact, you can use any method and any programming language to build source-tracker's native host, not limited to just building tools.If you have a better implementation method or configurations for other build tools, you are welcome to contribute code and documentation to this project

## Usage

![](./assets/usage.gif)

# Support

If this project helps you, you can support me by buying me a coffee ☕

<p>
  <img src="./assets/Alipay.jpg" alt="Image 1" width="150" style="display:inline-block; margin-right:20px;">
  <img src="./assets/WeChatPay.png" alt="Image 2" width="150" style="display:inline-block; margin-right:20px;">
  <img src="./assets/PayPal.jpg" alt="Image 3" width="150" style="display:inline-block;">
</p>
