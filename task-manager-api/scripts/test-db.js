const { MongoMemoryServer } = require('mongodb-memory-server');
const mongoose = require('mongoose');

async function runTests() {
  console.log('Starting In-Memory MongoDB Server...');
  const mongoServer = await MongoMemoryServer.create();
  const mongoUri = mongoServer.getUri();
  console.log(`In-Memory MongoDB started at: ${mongoUri}`);

  // Override environment variables
  process.env.MONGO_URI = mongoUri;
  process.env.PORT = '5002';

  console.log('Starting Express server...');
  // Require server.js. It will load process.env.MONGO_URI and start the server.
  require('../server');

  // Wait for connection to establish
  await new Promise((resolve) => setTimeout(resolve, 3000));

  const baseUrl = 'http://localhost:5002/tasks';
  let createdTaskId = null;

  try {
    // 1. GET /tasks - Should be empty list
    console.log('\n--- 1. Testing GET /tasks (Empty list) ---');
    const resGetEmpty = await fetch(baseUrl);
    const dataGetEmpty = await resGetEmpty.json();
    console.log('Status:', resGetEmpty.status);
    console.log('Body:', JSON.stringify(dataGetEmpty));
    if (resGetEmpty.status !== 200 || !Array.isArray(dataGetEmpty) || dataGetEmpty.length !== 0) {
      throw new Error('GET /tasks failed on empty database');
    }

    // 2. POST /tasks - Create a valid task
    console.log('\n--- 2. Testing POST /tasks (Valid task) ---');
    const resPost = await fetch(baseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: "   Learn Mongoose and hooks   ",
        description: "Must trim title and set default values",
        priority: "high"
      })
    });
    const dataPost = await resPost.json();
    console.log('Status:', resPost.status);
    console.log('Body:', JSON.stringify(dataPost));
    if (resPost.status !== 201) {
      throw new Error('POST /tasks failed');
    }
    if (dataPost.title !== "Learn Mongoose and hooks") {
      throw new Error(`Pre-save hook failed: title is "${dataPost.title}", expected "Learn Mongoose and hooks"`);
    }
    if (dataPost.completed !== false) {
      throw new Error('Default completed failed');
    }
    if (dataPost.priority !== 'high') {
      throw new Error('Priority was not set correctly');
    }
    createdTaskId = dataPost._id;
    console.log('Task created successfully with ID:', createdTaskId);

    // 3. POST /tasks - Validation: Missing Title
    console.log('\n--- 3. Testing POST /tasks (Validation: Missing Title) ---');
    const resPostMissingTitle = await fetch(baseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        description: "No title provided",
        priority: "medium"
      })
    });
    const dataPostMissingTitle = await resPostMissingTitle.json();
    console.log('Status:', resPostMissingTitle.status);
    console.log('Body:', JSON.stringify(dataPostMissingTitle));
    if (resPostMissingTitle.status !== 400) {
      throw new Error('Expected 400 Bad Request for missing title');
    }
    if (dataPostMissingTitle.error !== "Validation failed" || !dataPostMissingTitle.details || !dataPostMissingTitle.details.title) {
      throw new Error('Invalid error response structure for missing title');
    }

    // 4. POST /tasks - Validation: Invalid Priority
    console.log('\n--- 4. Testing POST /tasks (Validation: Invalid Priority) ---');
    const resPostInvalidPriority = await fetch(baseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: "Valid Title",
        priority: "critical"
      })
    });
    const dataPostInvalidPriority = await resPostInvalidPriority.json();
    console.log('Status:', resPostInvalidPriority.status);
    console.log('Body:', JSON.stringify(dataPostInvalidPriority));
    if (resPostInvalidPriority.status !== 400) {
      throw new Error('Expected 400 Bad Request for invalid priority');
    }
    if (dataPostInvalidPriority.error !== "Validation failed" || !dataPostInvalidPriority.details || !dataPostInvalidPriority.details.priority) {
      throw new Error('Invalid error response structure for invalid priority');
    }

    // 5. GET /tasks - Check contains 1 task
    console.log('\n--- 5. Testing GET /tasks (After creation) ---');
    const resGetList = await fetch(baseUrl);
    const dataGetList = await resGetList.json();
    console.log('Status:', resGetList.status);
    console.log('Length:', dataGetList.length);
    if (dataGetList.length !== 1 || dataGetList[0]._id !== createdTaskId) {
      throw new Error('GET /tasks did not return correct task list');
    }

    // 6. GET /tasks/:id - Retrieve created task
    console.log('\n--- 6. Testing GET /tasks/:id (Valid ID) ---');
    const resGetById = await fetch(`${baseUrl}/${createdTaskId}`);
    const dataGetById = await resGetById.json();
    console.log('Status:', resGetById.status);
    console.log('Body:', JSON.stringify(dataGetById));
    if (resGetById.status !== 200 || dataGetById._id !== createdTaskId) {
      throw new Error('GET /tasks/:id failed');
    }

    // 7. GET /tasks/:id - Validation: Invalid ObjectId format
    console.log('\n--- 7. Testing GET /tasks/:id (Invalid format ID) ---');
    const resGetInvalidFormat = await fetch(`${baseUrl}/12345`);
    const dataGetInvalidFormat = await resGetInvalidFormat.json();
    console.log('Status:', resGetInvalidFormat.status);
    console.log('Body:', JSON.stringify(dataGetInvalidFormat));
    if (resGetInvalidFormat.status !== 404) {
      throw new Error('Expected 404 Not Found for malformed ID');
    }
    if (dataGetInvalidFormat.error !== "Task not found") {
      throw new Error('Expected "Task not found" error message');
    }

    // 8. GET /tasks/:id - Non-existent ID
    console.log('\n--- 8. Testing GET /tasks/:id (Non-existent valid ID) ---');
    const nonExistentId = new mongoose.Types.ObjectId().toString();
    const resGetNonExistent = await fetch(`${baseUrl}/${nonExistentId}`);
    const dataGetNonExistent = await resGetNonExistent.json();
    console.log('Status:', resGetNonExistent.status);
    console.log('Body:', JSON.stringify(dataGetNonExistent));
    if (resGetNonExistent.status !== 404) {
      throw new Error('Expected 404 Not Found for non-existent ID');
    }

    // 9. PUT /tasks/:id - Update completed and description
    console.log('\n--- 9. Testing PUT /tasks/:id (Valid update) ---');
    const resPut = await fetch(`${baseUrl}/${createdTaskId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        completed: true,
        description: "Updated description successfully",
        priority: "medium"
      })
    });
    const dataPut = await resPut.json();
    console.log('Status:', resPut.status);
    console.log('Body:', JSON.stringify(dataPut));
    if (resPut.status !== 200 || dataPut.completed !== true || dataPut.description !== "Updated description successfully" || dataPut.priority !== "medium") {
      throw new Error('PUT /tasks/:id failed');
    }

    // 10. PUT /tasks/:id - Validation: Invalid Priority Update
    console.log('\n--- 10. Testing PUT /tasks/:id (Validation: Invalid Priority Update) ---');
    const resPutInvalidPriority = await fetch(`${baseUrl}/${createdTaskId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        priority: "super-high"
      })
    });
    const dataPutInvalidPriority = await resPutInvalidPriority.json();
    console.log('Status:', resPutInvalidPriority.status);
    console.log('Body:', JSON.stringify(dataPutInvalidPriority));
    if (resPutInvalidPriority.status !== 400) {
      throw new Error('Expected 400 Bad Request for invalid priority update');
    }
    if (dataPutInvalidPriority.error !== "Validation failed" || !dataPutInvalidPriority.details || !dataPutInvalidPriority.details.priority) {
      throw new Error('Invalid error response structure for invalid priority update');
    }

    // 11. DELETE /tasks/:id - Delete task
    console.log('\n--- 11. Testing DELETE /tasks/:id ---');
    const resDelete = await fetch(`${baseUrl}/${createdTaskId}`, {
      method: 'DELETE'
    });
    const dataDelete = await resDelete.json();
    console.log('Status:', resDelete.status);
    console.log('Body:', JSON.stringify(dataDelete));
    if (resDelete.status !== 200 || dataDelete.message !== "Task deleted successfully") {
      throw new Error('DELETE /tasks/:id failed');
    }

    // 12. GET /tasks - Verify empty list
    console.log('\n--- 12. Testing GET /tasks (After deletion) ---');
    const resGetAfterDelete = await fetch(baseUrl);
    const dataGetAfterDelete = await resGetAfterDelete.json();
    console.log('Status:', resGetAfterDelete.status);
    console.log('Body:', JSON.stringify(dataGetAfterDelete));
    if (dataGetAfterDelete.length !== 0) {
      throw new Error('Task was not deleted properly');
    }

    console.log('\n=======================================');
    console.log('ALL API ENDPOINT TESTS PASSED SUCCESSFULLY!');
    console.log('=======================================');

  } catch (err) {
    console.error('\n❌ Test execution failed:', err.message);
    process.exit(1);
  } finally {
    console.log('\nCleaning up databases and servers...');
    await mongoose.disconnect();
    await mongoServer.stop();
    console.log('Cleanup finished. Exiting.');
    process.exit(0);
  }
}

runTests();
