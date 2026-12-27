# {{ .Title }}: {{ site.Title }}

{{ with .Params.summary }}{{ . }}. {{ end }}Web page: {{ .Permalink }}

{{ range .Pages }}- [{{ .Title }}]({{ with .OutputFormats.Get "md" }}{{ .Permalink }}{{ end }}), {{ .Date.Format "2006-01-02" }}
{{ else }}No posts yet.
{{ end }}
