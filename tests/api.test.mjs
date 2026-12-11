import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { stripTypeScriptTypes } from 'node:module';
import test from 'node:test';
import vm from 'node:vm';
import jaron from '../api/jaron.mjs';

test('Jaron-API antwortet auf POST und verarbeitet den Anbietertext', async t => {
  const request = {method:'POST', headers:{host:'lernwerk.example', origin:'https://lernwerk.example'}, body:{question:'Was ist ein Verb?'}};
  const reply = {
    setHeader() {},
    status(code) { this.code = code; return this; },
    json(body) { this.body = body; return this; },
  };
  const oldKey = process.env.OPENAI_API_KEY;
  t.after(() => {
    if (oldKey === undefined) delete process.env.OPENAI_API_KEY;
    else process.env.OPENAI_API_KEY = oldKey;
  });
  delete process.env.OPENAI_API_KEY;
  await jaron({...request, method:'GET'}, reply);
  assert.equal(reply.code, 405);
  await jaron(request, reply);
  assert.equal(reply.code, 503);

  process.env.OPENAI_API_KEY = 'test-key';
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(url, 'https://api.openai.com/v1/responses');
    assert.equal(JSON.parse(options.body).input[0].content, request.body.question);
    return Response.json({output:[{content:[{type:'output_text',text:'Ein Tätigkeitswort.'}]}]});
  });
  await jaron(request, reply);
  assert.equal(reply.code, 200);
  assert.equal(reply.body.answer, 'Ein Tätigkeitswort.');
});

test('book-to-topic validiert Anfragen und erhält Klassenstufe und Quellen', async () => {
  const source = await readFile(new URL('../supabase/functions/book-to-topic/index.ts', import.meta.url), 'utf8');
  let handler;
  let sent;
  const topic = {title:'Thema', explanation:'Erklärung', question:'Frage?', answers:['A','B','C'], correct:1};
  vm.runInNewContext(stripTypeScriptTypes(source), {
    Deno:{serve(callback) { handler = callback; }, env:{get:() => 'test-key'}},
    Response, URL, console,
    async fetch(_url, options) {
      sent = JSON.parse(options.body);
      return Response.json({output:[{content:[{
        type:'output_text', text:JSON.stringify(topic),
        annotations:[{type:'url_citation',url:'https://example.org/',title:'Quelle'}],
      }]}]});
    },
  });
  function request(body) {
    return new Request('https://lernwerk.example/book-to-topic', {method:'POST', body});
  }
  assert.equal((await handler(request('invalid'))).status, 400);
  assert.equal((await handler(request(JSON.stringify({mode:'book', text:'Zu kurz'})))).status, 400);
  const research = await handler(request(JSON.stringify({mode:'topic', topic:'Wasserkreislauf', grade:11})));
  assert.equal(research.status, 200);
  assert.match(sent.input, /11\. Klasse/);
  assert.equal(sent.tools[0].type, 'web_search');
  assert.deepEqual(await research.json(), {topic, sources:[{title:'Quelle', url:'https://example.org/'}]});
  const book = await handler(request(JSON.stringify({mode:'book', text:'Ein langer Beispieltext. '.repeat(8), grade:8})));
  assert.equal(book.status, 200);
  assert.match(sent.input, /8\. Klasse/);
  assert.equal(sent.tools.length, 0);
});
