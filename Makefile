.PHONY: setup run backend frontend migrate test clean

setup:
	@if [ "$(OS)" = "Windows_NT" ]; then \
		powershell -ExecutionPolicy Bypass -File scripts/setup.ps1; \
	else \
		chmod +x scripts/setup.sh && ./scripts/setup.sh; \
	fi

run:
	@if [ "$(OS)" = "Windows_NT" ]; then \
		powershell -ExecutionPolicy Bypass -File scripts/run.ps1; \
	else \
		chmod +x scripts/run.sh && ./scripts/run.sh; \
	fi

backend:
	cd backend && source venv/bin/activate && python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload

frontend:
	cd frontend && npm run dev

migrate:
	cd backend && alembic upgrade head

test:
	cd backend && pytest

lint:
	cd frontend && npm run lint

clean:
	@if [ "$(OS)" = "Windows_NT" ]; then \
		Remove-Item -Recurse -Force backend/venv -ErrorAction SilentlyContinue; \
		Remove-Item -Recurse -Force frontend/node_modules -ErrorAction SilentlyContinue; \
	else \
		rm -rf backend/venv frontend/node_modules; \
	fi