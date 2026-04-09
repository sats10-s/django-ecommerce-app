from django.contrib.auth.models import User
from django.test import TestCase

from .forms import CheckoutForm
from .models import Category, Product


class StoreTests(TestCase):
    def test_user_profile_is_created_with_user(self):
        user = User.objects.create_user(username='alice', password='secret123')
        self.assertEqual(user.profile.user.username, 'alice')

    def test_product_slug_is_generated(self):
        category = Category.objects.create(name='Wearables', slug='wearables')
        product = Product.objects.create(
            name='Everyday Watch',
            description='Simple and elegant.',
            price='199.99',
            stock=5,
            category=category,
        )
        self.assertEqual(product.slug, 'everyday-watch')

    def test_checkout_phone_validation(self):
        form = CheckoutForm(
            data={
                'shipping_name': 'Alice',
                'shipping_email': 'alice@example.com',
                'shipping_phone': '12345',
                'shipping_address': 'Somewhere',
            }
        )
        self.assertFalse(form.is_valid())
        self.assertIn('shipping_phone', form.errors)
