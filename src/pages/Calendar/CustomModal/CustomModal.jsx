import { Modal, ModalHeader, ModalBody, ModalFooter, Button } from "reactstrap";
import PropTypes from "prop-types";

export default function CustomModal({
                                        title = "Title",
                                        isOpen,
                                        toggle,
                                        onCancel,
                                        cancelText,
                                        onSubmit,
                                        submitText,
                                        onDelete,
                                        deleteText,
                                        children
                                    }) {
    return (
        <Modal isOpen={isOpen} toggle={toggle}>
            <ModalHeader toggle={toggle}>{title}</ModalHeader>
            <ModalBody>{children}</ModalBody>
            <ModalFooter>
                {onCancel && (
                    <Button color="secondary" onClick={onCancel}>
                        {cancelText || "Cancel"}
                    </Button>
                )}
                {onDelete && (
                    <Button color="primary" onClick={onDelete}>
                        {deleteText || "Delete"}
                    </Button>
                )}
                {onSubmit && (
                    <Button color="primary" onClick={onSubmit}>
                        {submitText || "Submit"}
                    </Button>
                )}
            </ModalFooter>
        </Modal>
    );
}

CustomModal.propTypes = {
    title: PropTypes.string,
    isOpen: PropTypes.bool.isRequired,
    toggle: PropTypes.func.isRequired,
    onCancel: PropTypes.func,
    cancelText: PropTypes.string,
    onSubmit: PropTypes.func,
    submitText: PropTypes.string,
    onDelete: PropTypes.func,
    deleteText: PropTypes.string,
    children: PropTypes.node
};
