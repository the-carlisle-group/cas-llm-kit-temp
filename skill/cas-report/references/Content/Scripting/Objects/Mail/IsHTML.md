# IsHTML

Force the Mail object to treat the Body text as HTML.

### Example

```
M ← Mail.New ''
M.Subject ← CharString.New 'test'
M.AddTo 'support@carlislegroup.com'
M.Body ← 'this is test &lt;b&gt;this&lt;/b&gt; &lt;h1&gt;item.&lt;/h1&gt;'
M.IsHTML ← Boolean.New 1
M.Send ''
```
