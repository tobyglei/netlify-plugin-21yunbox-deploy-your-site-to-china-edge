/*
21YunBox build plugin, version 1.1.1: the final version.

This plugin has been replaced by 21YunBox China Optimizer
(@21yunbox/netlify-plugin-china-optimizer). This version no longer uploads
anything and never fails a deploy: after a successful deploy it only shows a
notice in the deploy summary, asking the site owner to remove the plugin.
*/

const TITLE = '21YunBox build plugin: replaced';
const SUMMARY = 'This plugin has been replaced by 21YunBox China Optimizer. Please remove it.';
const DETAILS = [
  'This version no longer uploads anything, and your deploy is not affected.',
  'To remove it: Project configuration > Developer settings > Build plugins, or',
  'delete its [[plugins]] entry from netlify.toml.',
  '',
  'To run this site in mainland China, get started with 21YunBox China',
  'Optimizer, a fully managed service: 21YunBox delivers your Netlify site',
  'from inside China and runs the ICP filing with your company or partner there:',
  // Netlify renders this text as Markdown: <URL> becomes a link, a bare URL doesn't.
  '<https://www.netlify.com/integrations/21yunbox/china-optimizer/>',
].join('\n');

export const onSuccess = function ({ utils }) {
  try {
    utils.status.show({ title: TITLE, summary: SUMMARY, text: DETAILS });
  } catch (err) {
    // Showing the notice must never affect the deploy.
    console.log(`[21YunBox] ${SUMMARY}`);
  }
};
