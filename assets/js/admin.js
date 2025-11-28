(function ($) {
    $(function () {

        // Seleccionar / deseleccionar todos los leads
        $('#ecf7l-select-all').on('change', function () {
            var checked = $(this).is(':checked');
            $('.ecf7l-lead-checkbox').prop('checked', checked);
        });

        $(document).on('change', '.ecf7l-lead-checkbox', function () {
            if (!$(this).is(':checked')) {
                $('#ecf7l-select-all').prop('checked', false);
            }
        });

        // Mostrar selector de usuario solo cuando la acción sea "assign"
        var $bulkAction        = $('#ecf7l-bulk-action');
        var $bulkAssignWrapper = $('#ecf7l-bulk-assign-user-wrap');

        function toggleBulkAssign() {
            if ($bulkAction.val() === 'assign') {
                $bulkAssignWrapper.show();
            } else {
                $bulkAssignWrapper.hide();
            }
        }

        if ($bulkAction.length && $bulkAssignWrapper.length) {
            toggleBulkAssign();
            $bulkAction.on('change', toggleBulkAssign);
        }

    });
})(jQuery);
