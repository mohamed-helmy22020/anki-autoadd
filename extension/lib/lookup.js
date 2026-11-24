import { runLibre } from './runLibre.js';
import { runGoogle } from './runGoogle.js';
import { runBing } from './runBing.js';
import { runAi } from './runAi.js';
import { toError, providerResult } from './providerState.js';

export async function lookup(payload) {
  const word = String(payload?.q ?? '').trim();
  const source = payload?.source;
  const target = payload?.target;
  const alternatives = payload?.alternatives ?? 3;
  const enabled = payload?.providers ?? { libre: true, google: true, bing: true, ai: false };

  const providers = {
    libre: enabled.libre ? null : providerResult('loading', null, null),
    google: enabled.google ? null : providerResult('loading', null, null),
    bing: enabled.bing ? null : providerResult('loading', null, null),
    ai: enabled.ai ? null : providerResult('loading', null, null),
  };

  const tasks = [];
  if (enabled.libre) tasks.push(runLibre(word, source, target, alternatives).then((r) => { providers.libre = r; }).catch((e) => { providers.libre = toError(e); }));
  if (enabled.google) tasks.push(runGoogle(word, source, target).then((r) => { providers.google = r; }).catch((e) => { providers.google = toError(e); }));
  if (enabled.bing) tasks.push(runBing(word, source, target).then((r) => { providers.bing = r; }).catch((e) => { providers.bing = toError(e); }));
  if (enabled.ai) tasks.push(runAi(word, source, target, payload.aiProvider, payload.aiModel, payload.aiBaseUrl, payload.aiApiKey).then((r) => { providers.ai = r; }).catch((e) => { providers.ai = toError(e); }));

  await Promise.all(tasks);

  if (!enabled.libre) providers.libre = providerResult('loading', null, null);
  if (!enabled.google) providers.google = providerResult('loading', null, null);
  if (!enabled.bing) providers.bing = providerResult('loading', null, null);
  if (!enabled.ai) providers.ai = providerResult('loading', null, null);

  return { word, source, target, providers };
}
