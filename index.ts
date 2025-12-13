import concurrently from 'concurrently';

const isProd = process.env.NODE_ENV === 'production';

if (isProd) {
    concurrently([
        {
            name: 'server',
            command: 'bun run start',
            cwd: 'packages/server',
            prefixColor: 'green',
        },
        {
            name: 'client',
            command: 'bun run preview',
            cwd: 'packages/client',
            prefixColor: 'yellow',
        },
    ]);
} else {
    concurrently([
        {
            name: 'server',
            command: 'bun run dev',
            cwd: 'packages/server',
            prefixColor: 'green',
        },
        {
            name: 'client',
            command: 'bun run dev',
            cwd: 'packages/client',
            prefixColor: 'yellow',
        },
    ]);
}
