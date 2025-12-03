const axios = require('axios');

async function getIssues() {
  try {
    const projectId = encodeURIComponent(process.env.GITLAB_PROJECT_ID);
    const response = await axios.get(
      `${process.env.GITLAB_API_URL}/projects/${projectId}/issues`,
      { headers: { 'Private-Token': process.env.GITLAB_TOKEN } }
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching GitLab issues:', error.message);
    return [];
  }
}

module.exports = { getIssues };
