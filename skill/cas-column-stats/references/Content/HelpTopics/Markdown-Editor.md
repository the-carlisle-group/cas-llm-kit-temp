# Markdown Editor

The Interactive Markdown Editor is a powerful tool for creating formatted documentation with embedded CAS expressions. It provides a live preview as you type and supports GitHub Flavored Markdown (GFM) syntax along with dynamic data calculations.

## Key Features

- **Live Preview** - See your formatted content in real-time as you type
- **Smart Selection Formatting** - Select text and use toolbar buttons to apply formatting
- **Synchronized Scrolling** - Both editor and preview panes scroll together
- **CAS Expressions** - Embed live calculations that update automatically
- **Multiple View Modes** - Split view, edit-only, or preview-only
- **Line Wrap Control** - Toggle line wrapping independently for editor and preview

## Basic Markdown Syntax

### Text Formatting

Apply basic text formatting using these markdown patterns:

Format | Syntax | Result
-- | -- | --
Bold | `**text**` | **text**
Italic | `*text*` | *text*
Inline Code | `` `code` `` | `code`
Strikethrough | `~~text~~` | ~~text~~

### Headings

Create headings using hash symbols:

```
# Heading 1
## Heading 2
### Heading 3
```

Renders as:

# Heading 1
## Heading 2
### Heading 3

### Lists

Create bullet lists:
```
- First item
- Second item
- Third item
```

Renders as:

- First item
- Second item
- Third item

Create numbered lists:
```
1. First step
2. Second step
3. Third step
```

Renders as:

1. First step
2. Second step
3. Third step

### Tables

Create tables using the Git-style format (no outer pipes):

```
Header 1 | Header 2 | Header 3
--|--|--
Cell 1.1 | Cell 1.2 | Cell 1.3
Cell 2.1 | Cell 2.2 | Cell 2.3
```

Renders as:

Header 1 | Header 2 | Header 3
--|--|--
Cell 1.1 | Cell 1.2 | Cell 1.3
Cell 2.1 | Cell 2.2 | Cell 2.3

#### Column Alignment

Control column alignment using colons in the separator row:

Alignment | Syntax | Example
--|--|--
Left (default) | `---` or `:---` | Left aligned text
Center | `:---:` | Centered text
Right | `---:` | Right aligned numbers

Example with alignment:

```
Product | Quantity | Price
:---|:---:|---:
Apples | 5 | $12.50
Bananas | 3 | $8.75
```

Renders as:

Product | Quantity | Price
:---|:---:|---:
Apples | 5 | $12.50
Bananas | 3 | $8.75

### Code Blocks

Create code blocks with triple backticks:

````
```
code block content
```
````

Renders as:

```
code block content
```

### Blockquotes

Create blockquotes using `>`:

```
> This is a quoted paragraph.
> It can span multiple lines.
```

Renders as:

> This is a quoted paragraph.
> It can span multiple lines.

### Inline HTML

You can embed HTML directly within your markdown for advanced formatting:

```
This is <span style="color: red;">red text</span> using HTML.

<div style="border: 1px solid #ccc; padding: 10px;">
Custom styled container with HTML
</div>
```

Renders as:

This is <span style="color: red;">red text</span> using HTML.

<div style="border: 1px solid #ccc; padding: 10px;">
Custom styled container with HTML
</div>

Common uses for inline HTML:
- Custom styling with inline CSS
- Special formatting not available in markdown
- Layout containers (divs, spans)
- Custom attributes and classes

Note: HTML is rendered as-is without sanitization.

## CAS Expressions

CAS expressions allow you to embed live calculations directly in your markdown. The syntax is:

```
@expression#format@
```

Where:
- **expression** - A CAS calculation or aggregation (e.g., `total CURBAL`, `nzwa RATE CURBAL`)
- **format** - Optional format string (e.g., `P<$>CI14`, `Q<%>F7.3`)

### CAS Expression Examples

Expression | Result
-- | --
`@total CURBAL#P<$>CI14@` | Displays total current balance as currency
`@nzwa RATE CURBAL#Q<%>F7.3@` | Displays weighted average rate as percentage
`@pct CURBAL (RATETYPE in 'F')#Q<%>F7.1@` | Percentage of fixed rate loans
`@count (AMTYPE in 'I')@` | Count of interest-only loans

### Using CAS Expressions in Tables

CAS expressions work inside table cells:

```
Loan Type | Count | Balance
--|--|--
Fixed Rate | @count (RATETYPE in 'F')@ | @total CURBAL (RATETYPE in 'F')#P<$>CI14@
Adjustable | @count (RATETYPE in 'A')@ | @total CURBAL (RATETYPE in 'A')#P<$>CI14@
```

### Escaping Expressions

To display the literal syntax without evaluation, prefix with a backslash:

```
\@expression#format@
```

This will display as: @expression#format@

### Opening the Expression Builder

Multiple ways to insert or edit CAS expressions:

1. Click the calculator icon in the toolbar
2. Double-click an evaluated result in the preview
3. Double-click within an expression in the source editor
4. Press **F3** while cursor is in an expression

The Expression Builder opens in a dialog and allows you to construct expressions interactively. When you save, the new expression replaces the old one in the source, preserving the format string.

## Toolbar Features

### Text Formatting
- **Bold** (Ctrl+B) - Make selected text bold
- **Italic** (Ctrl+I) - Make selected text italic
- **Strikethrough** - Add strikethrough formatting
- **Inline Code** - Format as inline code

### Headings
- **H1, H2, H3** - Convert line to heading level 1, 2, or 3

### Lists
- **Bullet List** - Create or toggle bullet list
- **Numbered List** - Create or toggle numbered list
- **Blockquote** - Add blockquote formatting

### Insertions
- **Code Block** - Insert fenced code block
- **Table** - Insert table template
- **Horizontal Rule** - Insert horizontal divider
- **CAS Expression** - Insert expression template

## View Modes

Switch between three view modes using the toolbar buttons:

- **Split View** (default) - Editor and preview side-by-side
- **Edit Only** - Show only the source editor
- **Preview Only** - Show only the rendered preview

## Line Wrap Options

Control line wrapping independently for each pane:

- **Editor Wrap Toggle** - Enable/disable line wrapping in source editor
- **Preview Wrap Toggle** - Enable/disable line wrapping in preview pane

Default is no wrapping (horizontal scrollbars appear for wide content). Wrap settings are saved automatically.

## Keyboard Shortcuts

Shortcut | Action
-- | --
Ctrl+B | Bold
Ctrl+I | Italic
Tab | Insert tab character (doesn't leave editor)
F3 | Open Expression Builder (when cursor in expression)

## Tips and Best Practices

1. **Use CAS expressions for live data** - Embed calculations that automatically update as you update the document
2. **Keep expressions simple** - Complex expressions may be slower to evaluate
3. **Use format strings** - Always specify format strings for consistent number display
4. **Test expressions first** - Use the Expression Builder to validate expressions before embedding
5. **Escape literal @** - Use `\@` when you want to show the syntax without evaluation
6. **Tables for summary data** - Use tables with CAS expressions to create dynamic summary reports

## Limitations

- **Links**: Rendered as plain text (not clickable)
- **Images**: Not rendered or displayed
- **Expression Evaluation**: Requires data in the current file

## See Also

- [Using the Expression Builder](Expression-Builder.md)
- [Format Strings](Format-Strings.md)
- [User Functions Overview](User-Functions-Overview.md)
