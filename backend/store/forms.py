import re

from django import forms
from django.contrib.auth.forms import UserCreationForm
from django.contrib.auth.models import User

from .models import CartItem, Order, UserProfile


class RegisterForm(UserCreationForm):
    email = forms.EmailField(required=True)

    class Meta(UserCreationForm.Meta):
        model = User
        fields = ('username', 'email', 'password1', 'password2')


class ProfileForm(forms.ModelForm):
    class Meta:
        model = UserProfile
        fields = ('address', 'phone')


class AddToCartForm(forms.ModelForm):
    quantity = forms.IntegerField(min_value=1)

    class Meta:
        model = CartItem
        fields = ('quantity',)

    def __init__(self, *args, **kwargs):
        self.product = kwargs.pop('product')
        super().__init__(*args, **kwargs)

    def clean_quantity(self):
        quantity = self.cleaned_data['quantity']
        if quantity > self.product.stock:
            raise forms.ValidationError('Quantity cannot exceed available stock.')
        return quantity


class CheckoutForm(forms.ModelForm):
    class Meta:
        model = Order
        fields = (
            'shipping_name',
            'shipping_email',
            'shipping_phone',
            'shipping_address',
        )

    def clean_shipping_phone(self):
        value = self.cleaned_data['shipping_phone']
        if not re.match(r'^\d{10}$', value):
            raise forms.ValidationError('Phone number must be exactly 10 digits.')
        return value
