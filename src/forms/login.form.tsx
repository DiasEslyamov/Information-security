import { Form, Input, Button } from "@heroui/react";
import { useState } from "react";

interface IProps {
  onClose: () => void;
}

const LoginForm = ({ onClose }: IProps) => {
  // Хук useState для хранения состояния полей формы: email и password.
  // Поле 'confirmPassword' удалено, так как оно не нужно для логина.
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("set formdata: ", formData);
    onClose();
  };

  return (
    <Form className="w-full" onSubmit={handleSubmit}>
      <Input
        aria-label="Email"
        isRequired // Поле отмечено как обязательное [cite: 17]
        name="email"
        placeholder="Введите email"
        type="email"
        value={formData.email}
        classNames={{
          inputWrapper: "bg-default-100",
          input: "text-sm focus:outline-none ",
        }}
        onChange={(e) =>
          setFormData({ ...formData, email: e.target.value })
        }
        validate={(value) => {
          if (!value) return "Почта обязательна"; // Валидация на обязательное заполнение
          return null;
        }}
      />
      <Input
        isRequired // Поле отмечено как обязательное [cite: 17]
        name="password"
        placeholder="Введите пароль"
        type="password"
        value={formData.password}
        classNames={{
          inputWrapper: "bg-default-100",
          input: "text-sm focus:outline-none ",
        }}
        onChange={(e) =>
          setFormData({ ...formData, password: e.target.value })
        }
        validate={(value) => {
          if (!value) return "Пароль обязателен"; // Валидация на обязательное заполнение
          return null;
        }}
      />
      
      <div className="flex w-[100%] gap-4 items-center pt-8 justify-end">
        <Button variant="light" onPress={onClose}>
          Отмена
        </Button>
        <Button color="primary" type="submit">
          Войти
        </Button>
      </div>
    </Form>
  );
};

export default LoginForm;