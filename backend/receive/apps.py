from django.apps import AppConfig


class ReceiveConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'receive'

    def ready(self):
        import receive.signals