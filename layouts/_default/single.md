# {{ .Title }}: {{ site.Title }}

{{ with .Params.summary }}{{ . }}. {{ end }}{{ if not .Date.IsZero }}{{ .Date.Format "2006-01-02" }}. {{ end }}Web page: {{ .Permalink }}

{{ strings.TrimSpace .RawContent }}
