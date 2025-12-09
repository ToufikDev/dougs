build: 
	docker-compose build --no-cache --force-rm

up: 
	docker-compose up --remove-orphans --force-recreate -d

logs: 
	docker-compose logs -f --tail=300

down: 
	docker-compose down

start: up logs