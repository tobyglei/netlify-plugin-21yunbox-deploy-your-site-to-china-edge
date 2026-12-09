/*
21YunBox build plugin, version 1.1.0: the final version.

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
  'Optimizer. We handle the ICP filing, and the 21YunBox Optimizer, an overlay',
  'on your existing Netlify site, delivers it inside China:',
  'https://www.netlify.com/integrations/21yunbox/china-optimizer/',
].join('\n');

export const onSuccess = function ({ utils }) {
  try {
    utils.status.show({ title: TITLE, summary: SUMMARY, text: DETAILS });
  } catch (err) {
    // Showing the notice must never affect the deploy.
    console.log(`[21YunBox] ${SUMMARY}`);
  }
};
