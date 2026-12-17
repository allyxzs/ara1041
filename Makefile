.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1041 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1041 demo

grafico:
	./bin/ara1041 grafico > assets/grafico.svg

serve:
	./bin/ara1041 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1041 grafico > /tmp/ara1041-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1041-grafico-check.svg
	./bin/ara1041 demo > /dev/null
	./bin/ara1041 avaliar exemplo/sitio.json > /dev/null

clean:
	rm -rf node_modules dist
