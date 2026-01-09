module.exports = {
  plugins: [
    [
      'module-resolver',
      {
        root: ['./'],
        alias: {
          '@src': './src',
          '@common': './src/common',
          '@config': './src/config',
          '@auth': './src/auth',
          '@users': './src/users',
          '@persons': './src/persons',
          '@family-trees': './src/family-trees',
          '@members': './src/members',
          '@contexts': './src/contexts',
          '@events': './src/events',
          '@invitations': './src/invitations',
          '@relationships': './src/relationships',
        },
        extensions: ['.ts', '.js'],
      },
    ],
  ],
};
