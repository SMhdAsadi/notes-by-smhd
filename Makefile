.PHONY: dev build

dev:
	hugo server --buildDrafts --cleanDestinationDir

build:
	hugo --gc --minify
