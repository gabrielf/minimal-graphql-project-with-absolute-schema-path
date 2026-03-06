const {join} = require("node:path");

// Changing to any other schemaPath will work

// Absolute paths
// const schemaPath = join(__dirname,'./schema.graphqls');        // Works!
// const schemaPath = join(__dirname,'./subdir/schema.graphqls'); // Works!
const schemaPath = join(__dirname,'../schema.graphqls');          // Does not work!

// Relative paths
// const schemaPath = './schema.graphqls';        // Works!
// const schemaPath = './subdir/schema.graphqls'; // Works!
// const schemaPath = '../schema.graphqls';       // Works!

module.exports = {
  schema: schemaPath,
  documents: '**/*.graphql',
};

// Log for debugging purposes to verify the schema path being used
console.log(JSON.stringify(module.exports, null, 2));
